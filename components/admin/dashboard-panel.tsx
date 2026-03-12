'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Users, Mail, Eye, TrendingUp, BarChart3,
  LogOut, Menu, X, Home, FileText, Settings,
  UserPlus, MessageSquare, Bell, RefreshCw,
  ChevronDown, Search, Download, Trash2, Edit
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { stats as statsApi, leads as leadsApi, newsletter, contact } from '@/lib/api'

interface AdminDashboardPanelProps {
  token: string
  onLogout: () => void
}

const statusColors: Record<string, string> = {
  new: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  contacted: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  qualified: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  proposal: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  converted: 'bg-primary/20 text-primary border-primary/30',
  lost: 'bg-red-500/20 text-red-400 border-red-500/30',
}

const statusLabels: Record<string, string> = {
  new: 'Novo',
  contacted: 'Contactado',
  qualified: 'Qualificado',
  proposal: 'Proposta',
  converted: 'Convertido',
  lost: 'Perdido',
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('pt-PT', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function AdminDashboardPanel({ token, onLogout }: AdminDashboardPanelProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  
  // Data states
  const [dashboardData, setDashboardData] = useState<any>(null)
  const [leads, setLeads] = useState<any[]>([])
  const [subscribers, setSubscribers] = useState<any[]>([])
  const [messages, setMessages] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)
  
  // Filters
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const fetchData = async () => {
    try {
      setRefreshing(true)
      
      const [dashboard, leadsData, subscribersData, messagesData] = await Promise.all([
        statsApi.getDashboard(token),
        leadsApi.getAll(token, { page: 1 }),
        newsletter.getSubscribers(token, { page: 1 }),
        contact.getAll(token, { page: 1 }),
      ])
      
      setDashboardData(dashboard)
      setLeads(leadsData.data || [])
      setSubscribers(subscribersData.data || [])
      setMessages(messagesData.data || [])
      
      // Get user from localStorage
      const storedUser = localStorage.getItem('nextera_admin_user')
      if (storedUser) {
        setUser(JSON.parse(storedUser))
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setIsLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [token])

  const handleUpdateLeadStatus = async (leadId: number, newStatus: string) => {
    try {
      await leadsApi.update(token, leadId, { status: newStatus })
      fetchData()
    } catch (error) {
      console.error('Error updating lead:', error)
    }
  }

  const handleMarkMessageRead = async (messageId: number) => {
    try {
      await contact.updateStatus(token, messageId, 'read')
      fetchData()
    } catch (error) {
      console.error('Error updating message:', error)
    }
  }

  const filteredLeads = leads.filter(lead => {
    const matchesStatus = leadStatusFilter === 'all' || lead.status === leadStatusFilter
    const matchesSearch = !searchQuery || 
      lead.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">A carregar dashboard...</p>
        </div>
      </div>
    )
  }

  const overview = dashboardData?.overview || {}
  const charts = dashboardData?.charts || {}

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-200 ease-in-out
        lg:translate-x-0 lg:static
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-border">
            <Link href="/" className="text-xl font-bold">
              <span className="text-primary">Next</span>Era
            </Link>
            <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            <Button 
              variant={activeTab === 'overview' ? 'secondary' : 'ghost'} 
              className="w-full justify-start gap-3"
              onClick={() => setActiveTab('overview')}
            >
              <BarChart3 className="w-4 h-4" />
              Dashboard
            </Button>
            <Button 
              variant={activeTab === 'leads' ? 'secondary' : 'ghost'} 
              className="w-full justify-start gap-3"
              onClick={() => setActiveTab('leads')}
            >
              <Users className="w-4 h-4" />
              Leads CRM
              {overview.leads?.new > 0 && (
                <Badge className="ml-auto bg-primary">{overview.leads.new}</Badge>
              )}
            </Button>
            <Button 
              variant={activeTab === 'messages' ? 'secondary' : 'ghost'} 
              className="w-full justify-start gap-3"
              onClick={() => setActiveTab('messages')}
            >
              <MessageSquare className="w-4 h-4" />
              Mensagens
              {overview.messages?.unread > 0 && (
                <Badge variant="destructive" className="ml-auto">{overview.messages.unread}</Badge>
              )}
            </Button>
            <Button 
              variant={activeTab === 'newsletter' ? 'secondary' : 'ghost'} 
              className="w-full justify-start gap-3"
              onClick={() => setActiveTab('newsletter')}
            >
              <Mail className="w-4 h-4" />
              Newsletter
            </Button>
            <Button 
              variant={activeTab === 'analytics' ? 'secondary' : 'ghost'} 
              className="w-full justify-start gap-3"
              onClick={() => setActiveTab('analytics')}
            >
              <TrendingUp className="w-4 h-4" />
              Analytics
            </Button>
          </nav>

          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-sm font-medium text-primary">
                  {user?.email?.charAt(0).toUpperCase() || 'A'}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user?.name || 'Admin'}</p>
                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1" asChild>
                <Link href="/">
                  <Home className="w-4 h-4 mr-2" />
                  Site
                </Link>
              </Button>
              <Button variant="outline" size="sm" className="flex-1" onClick={onLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card/50 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-semibold capitalize">
              {activeTab === 'overview' ? 'Dashboard' : activeTab === 'leads' ? 'Leads CRM' : activeTab}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={fetchData} disabled={refreshing}>
              <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
              Atualizar
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              {overview.messages?.unread > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
              )}
            </Button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Leads</p>
                        <p className="text-3xl font-bold">{overview.leads?.total || 0}</p>
                        <p className="text-xs text-primary mt-1">
                          +{overview.leads?.new || 0} novos
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <UserPlus className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Subscritores</p>
                        <p className="text-3xl font-bold">{overview.newsletter?.subscribers || 0}</p>
                        <p className="text-xs text-secondary mt-1">Newsletter ativa</p>
                      </div>
                      <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                        <Mail className="w-6 h-6 text-secondary" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-blue-500">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Mensagens</p>
                        <p className="text-3xl font-bold">{messages.length}</p>
                        <p className="text-xs text-blue-500 mt-1">
                          {overview.messages?.unread || 0} não lidas
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <MessageSquare className="w-6 h-6 text-blue-500" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-emerald-500">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Visualizações</p>
                        <p className="text-3xl font-bold">{overview.pageViews?.month || 0}</p>
                        <p className="text-xs text-emerald-500 mt-1">
                          {overview.pageViews?.today || 0} hoje
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                        <Eye className="w-6 h-6 text-emerald-500" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Charts Row */}
              <div className="grid lg:grid-cols-3 gap-6 mb-8">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Taxa de Conversão</CardTitle>
                    <CardDescription>Distribuição de leads por estado</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-4">
                      {charts.leadStatuses?.map((item: any) => (
                        <div key={item.status} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                          <Badge className={statusColors[item.status]}>
                            {statusLabels[item.status] || item.status}
                          </Badge>
                          <span className="text-2xl font-bold">{item.count}</span>
                        </div>
                      ))}
                      {(!charts.leadStatuses || charts.leadStatuses.length === 0) && (
                        <p className="text-muted-foreground">Sem dados de leads ainda.</p>
                      )}
                    </div>
                    {overview.leads?.conversionRate && (
                      <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
                        <p className="text-sm text-muted-foreground">Taxa de Conversão</p>
                        <p className="text-3xl font-bold text-primary">{overview.leads.conversionRate}%</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Top Páginas</CardTitle>
                    <CardDescription>Últimos 30 dias</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {charts.topPages?.slice(0, 5).map((item: any, index: number) => (
                        <div key={item.page_url} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground w-4">{index + 1}.</span>
                            <span className="text-sm truncate max-w-[150px]">{item.page_url}</span>
                          </div>
                          <Badge variant="outline">{item.views}</Badge>
                        </div>
                      ))}
                      {(!charts.topPages || charts.topPages.length === 0) && (
                        <p className="text-sm text-muted-foreground">Sem dados de visualização.</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Leads Recentes</CardTitle>
                  <CardDescription>Últimos leads registados</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nome</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Empresa</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead>Data</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {leads.slice(0, 5).map((lead) => (
                        <TableRow key={lead.id}>
                          <TableCell className="font-medium">{lead.name}</TableCell>
                          <TableCell>{lead.email}</TableCell>
                          <TableCell>{lead.company || '-'}</TableCell>
                          <TableCell>
                            <Badge className={statusColors[lead.status]}>
                              {statusLabels[lead.status] || lead.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {formatDate(lead.created_at)}
                          </TableCell>
                        </TableRow>
                      ))}
                      {leads.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                            Nenhum lead registado ainda.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </>
          )}

          {/* Leads CRM Tab */}
          {activeTab === 'leads' && (
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <CardTitle>Gestão de Leads</CardTitle>
                    <CardDescription>CRM simples para gerir os seus leads</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input 
                        placeholder="Pesquisar..." 
                        className="pl-9 w-[200px]"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <Select value={leadStatusFilter} onValueChange={setLeadStatusFilter}>
                      <SelectTrigger className="w-[150px]">
                        <SelectValue placeholder="Estado" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todos</SelectItem>
                        <SelectItem value="new">Novos</SelectItem>
                        <SelectItem value="contacted">Contactados</SelectItem>
                        <SelectItem value="qualified">Qualificados</SelectItem>
                        <SelectItem value="proposal">Proposta</SelectItem>
                        <SelectItem value="converted">Convertidos</SelectItem>
                        <SelectItem value="lost">Perdidos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Telefone</TableHead>
                      <TableHead>Empresa</TableHead>
                      <TableHead>Serviço</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Data</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredLeads.map((lead) => (
                      <TableRow key={lead.id}>
                        <TableCell className="font-medium">{lead.name}</TableCell>
                        <TableCell>
                          <a href={`mailto:${lead.email}`} className="hover:text-primary">
                            {lead.email}
                          </a>
                        </TableCell>
                        <TableCell>{lead.phone || '-'}</TableCell>
                        <TableCell>{lead.company || '-'}</TableCell>
                        <TableCell>{lead.service || '-'}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-auto p-0">
                                <Badge className={`${statusColors[lead.status]} cursor-pointer`}>
                                  {statusLabels[lead.status] || lead.status}
                                  <ChevronDown className="w-3 h-3 ml-1" />
                                </Badge>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              {Object.entries(statusLabels).map(([value, label]) => (
                                <DropdownMenuItem 
                                  key={value}
                                  onClick={() => handleUpdateLeadStatus(lead.id, value)}
                                >
                                  <Badge className={`${statusColors[value]} mr-2`}>{label}</Badge>
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {formatDate(lead.created_at)}
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                    {filteredLeads.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                          Nenhum lead encontrado.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {/* Messages Tab */}
          {activeTab === 'messages' && (
            <Card>
              <CardHeader>
                <CardTitle>Mensagens de Contacto</CardTitle>
                <CardDescription>Mensagens recebidas através do formulário de contacto</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Assunto</TableHead>
                      <TableHead>Mensagem</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Data</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {messages.map((msg) => (
                      <TableRow key={msg.id} className={msg.status === 'unread' ? 'bg-primary/5' : ''}>
                        <TableCell className="font-medium">{msg.name}</TableCell>
                        <TableCell>
                          <a href={`mailto:${msg.email}`} className="hover:text-primary">
                            {msg.email}
                          </a>
                        </TableCell>
                        <TableCell>{msg.subject || '-'}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{msg.message}</TableCell>
                        <TableCell>
                          <Badge variant={msg.status === 'unread' ? 'default' : 'outline'}>
                            {msg.status === 'unread' ? 'Nova' : msg.status === 'read' ? 'Lida' : 'Respondida'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {formatDate(msg.created_at)}
                        </TableCell>
                        <TableCell>
                          {msg.status === 'unread' && (
                            <Button 
                              variant="ghost" 
                              size="icon"
                              onClick={() => handleMarkMessageRead(msg.id)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                    {messages.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                          Nenhuma mensagem recebida ainda.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {/* Newsletter Tab */}
          {activeTab === 'newsletter' && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Subscritores da Newsletter</CardTitle>
                    <CardDescription>Gerir subscritores e exportar lista</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Exportar CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Email</TableHead>
                      <TableHead>Nome</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Fonte</TableHead>
                      <TableHead>Data de Subscrição</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subscribers.map((sub) => (
                      <TableRow key={sub.id}>
                        <TableCell className="font-medium">{sub.email}</TableCell>
                        <TableCell>{sub.name || '-'}</TableCell>
                        <TableCell>
                          <Badge variant={sub.status === 'active' ? 'default' : 'outline'}>
                            {sub.status === 'active' ? 'Ativo' : 'Inativo'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{sub.source || 'website'}</Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {formatDate(sub.created_at)}
                        </TableCell>
                      </TableRow>
                    ))}
                    {subscribers.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                          Nenhum subscritor ainda.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-6">
                    <p className="text-sm text-muted-foreground">Visualizações Hoje</p>
                    <p className="text-3xl font-bold">{overview.pageViews?.today || 0}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <p className="text-sm text-muted-foreground">Esta Semana</p>
                    <p className="text-3xl font-bold">{overview.pageViews?.week || 0}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <p className="text-sm text-muted-foreground">Este Mês</p>
                    <p className="text-3xl font-bold">{overview.pageViews?.month || 0}</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Páginas Mais Visitadas</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Página</TableHead>
                        <TableHead className="text-right">Visualizações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {charts.topPages?.map((page: any) => (
                        <TableRow key={page.page_url}>
                          <TableCell>{page.page_url}</TableCell>
                          <TableCell className="text-right font-medium">{page.views}</TableCell>
                        </TableRow>
                      ))}
                      {(!charts.topPages || charts.topPages.length === 0) && (
                        <TableRow>
                          <TableCell colSpan={2} className="text-center text-muted-foreground py-8">
                            Sem dados de analytics ainda.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
