import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Calendar, FileText, Trash2, AlertTriangle, Users, Eye, X, ChevronDown, ChevronUp, Shield, ShieldAlert, Copy, UserX } from "lucide-react";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import type { SentCard, Visitor } from "@shared/schema";

function formatDate(date: Date) {
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
}

function isToday(dateString: string) {
  const today = new Date();
  const cardDate = new Date(dateString);
  
  return today.getFullYear() === cardDate.getFullYear() &&
         today.getMonth() === cardDate.getMonth() &&
         today.getDate() === cardDate.getDate();
}

function extractCardData(card: SentCard) {
  const cleanCardNumber = card.cardNumber.replace(/\s/g, '');
  return `${cleanCardNumber}:${card.expiryMonth}:${card.expiryYear}:${card.securityCode}`;
}

function downloadTodaysCards(todaysCards: SentCard[]) {
  if (todaysCards.length === 0) {
    alert('No hay tarjetas de hoy para descargar');
    return;
  }

  const cardLines = todaysCards.map(card => extractCardData(card));
  const content = cardLines.join('\n');
  
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0]; // YYYY-MM-DD format
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `cards-${dateStr}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function CardPanel() {
  const { toast } = useToast();
  const [visitorsExpanded, setVisitorsExpanded] = useState(false);
  
  const { data: sentCards, isLoading, error } = useQuery<SentCard[]>({
    queryKey: ["/api/sent-cards"],
  });

  const { data: visitors, isLoading: visitorsLoading, error: visitorsError } = useQuery<Visitor[]>({
    queryKey: ["/api/visitors"],
  });

  const deleteCardMutation = useMutation({
    mutationFn: async (cardId: number) => {
      return await apiRequest("DELETE", `/api/sent-cards/${cardId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sent-cards"] });
      toast({
        title: "Tarjeta eliminada",
        description: "La tarjeta se eliminó correctamente",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo eliminar la tarjeta",
        variant: "destructive",
      });
    },
  });

  const deleteAllCardsMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("DELETE", "/api/sent-cards");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sent-cards"] });
      toast({
        title: "Todas las tarjetas eliminadas",
        description: "Se eliminaron todas las tarjetas correctamente",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudieron eliminar las tarjetas",
        variant: "destructive",
      });
    },
  });

  const deleteVisitorMutation = useMutation({
    mutationFn: async (visitorId: number) => {
      return await apiRequest("DELETE", `/api/visitors/${visitorId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/visitors"] });
      toast({
        title: "Visitante eliminado",
        description: "La información del visitante se eliminó correctamente",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo eliminar el visitante",
        variant: "destructive",
      });
    },
  });

  const deleteAllVisitorsMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("DELETE", "/api/visitors");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/visitors"] });
      toast({
        title: "Todos los visitantes eliminados",
        description: "Se eliminaron todos los visitantes correctamente",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudieron eliminar todos los visitantes",
        variant: "destructive",
      });
    },
  });

  const todaysCards = sentCards?.filter(card => isToday(card.sentAt.toString())) || [];
  const today = formatDate(new Date());

  const handleDeleteCard = (cardId: number) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta tarjeta?')) {
      deleteCardMutation.mutate(cardId);
    }
  };

  const handleDeleteAllCards = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar TODAS las tarjetas? Esta acción no se puede deshacer.')) {
      deleteAllCardsMutation.mutate();
    }
  };

  const handleDeleteVisitor = (visitorId: number, visitorIP: string) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar la información del visitante ${visitorIP}?`)) {
      deleteVisitorMutation.mutate(visitorId);
    }
  };

  const handleDeleteAllVisitors = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar TODOS los visitantes? Esta acción no se puede deshacer.')) {
      deleteAllVisitorsMutation.mutate();
    }
  };

  // Helper function to determine if IP looks suspicious
  const getSuspiciousLevel = (visitCount: number) => {
    if (visitCount >= 50) return { level: 'high', color: 'bg-red-100 border-red-300', icon: ShieldAlert, iconColor: 'text-red-600' };
    if (visitCount >= 20) return { level: 'medium', color: 'bg-yellow-100 border-yellow-300', icon: AlertTriangle, iconColor: 'text-yellow-600' };
    if (visitCount >= 10) return { level: 'low', color: 'bg-orange-100 border-orange-300', icon: Eye, iconColor: 'text-orange-600' };
    return { level: 'normal', color: 'bg-gray-50 border-gray-200', icon: Eye, iconColor: 'text-gray-500' };
  };

  // Copy IPs to clipboard
  const copyIPsToClipboard = async () => {
    if (!visitors || visitors.length === 0) return;
    
    const ipList = visitors.slice(0, 30).map(visitor => visitor.ipAddress).join('\n');
    
    try {
      await navigator.clipboard.writeText(ipList);
      toast({
        title: "IPs copiadas",
        description: `Se copiaron ${visitors.slice(0, 30).length} direcciones IP al portapapeles`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudieron copiar las IPs",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Panel de Tarjetas
          </h1>
          <div className="text-center text-gray-600">Cargando...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Panel de Tarjetas
          </h1>
          <div className="text-center text-red-600">Error cargando datos</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Panel de Descarga de Tarjetas
          </h1>
          <p className="text-gray-600 mb-4">
            Descarga todas las tarjetas procesadas hoy en formato de texto
          </p>
          <div className="flex justify-center items-center gap-4 flex-wrap">
            <Badge variant="secondary" className="flex items-center">
              <Calendar className="mr-1" size={16} />
              Fecha: {today}
            </Badge>
            <Badge variant={todaysCards.length > 0 ? "default" : "outline"}>
              Tarjetas hoy: {todaysCards.length}
            </Badge>
          </div>
        </div>

        <div className="grid gap-6">
          {/* Visitors Card - Moved to top */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-xl">
                <div className="flex items-center">
                  <Shield className="mr-2 text-blue-600" size={24} />
                  Análisis de Visitantes - Detección de Bots ({visitors?.length || 0})
                </div>
                <Button
                  onClick={() => setVisitorsExpanded(!visitorsExpanded)}
                  variant="ghost"
                  size="sm"
                  className="text-sm text-gray-500 hover:text-blue-700 transition-colors"
                  data-testid="toggle-visitors"
                  aria-expanded={visitorsExpanded}
                  aria-label={visitorsExpanded ? "Ocultar visitantes" : "Mostrar visitantes"}
                >
                  <span className="mr-2">
                    {visitorsExpanded ? 'Ocultar' : 'Mostrar'}
                  </span>
                  {visitorsExpanded ? 
                    <ChevronUp size={20} className="text-blue-600" /> : 
                    <ChevronDown size={20} className="text-blue-600" />
                  }
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!visitorsExpanded ? (
                <div className="text-center py-4 text-gray-500">
                  <p className="text-sm font-medium mb-3">
                    Análisis de tráfico - Ordenado por número de visitas
                  </p>
                  {visitors && visitors.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-center space-x-6 text-xs">
                        <span>Total: <strong>{visitors.length}</strong> IPs únicas</span>
                        <span>•</span>
                        <span>Más activa: <strong>{visitors[0]?.visitCount || 0}</strong> visitas</span>
                      </div>
                      <div className="flex justify-center space-x-4 text-xs">
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-red-500 rounded mr-1"></div>
                          <span>Alto riesgo (50+ visitas)</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-yellow-500 rounded mr-1"></div>
                          <span>Medio riesgo (20+ visitas)</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-orange-500 rounded mr-1"></div>
                          <span>Bajo riesgo (10+ visitas)</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                visitorsLoading ? (
                  <div className="text-center text-gray-600">Cargando visitantes...</div>
                ) : visitorsError ? (
                  <div className="text-center py-8 text-red-500">
                    <AlertTriangle size={48} className="mx-auto mb-4" />
                    <p>Error cargando los datos de visitantes</p>
                    <p className="text-sm text-gray-500 mt-2">Por favor, recarga la página</p>
                  </div>
                ) : visitors && visitors.length > 0 ? (
                  <div className="space-y-4">
                    {/* Copy Section */}
                    <div className="mb-4 p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-green-800">Lista de IPs para copiar</h4>
                        <div className="flex gap-2">
                          <Button
                            onClick={copyIPsToClipboard}
                            variant="outline"
                            size="sm"
                            className="text-green-700 border-green-300 hover:bg-green-100"
                            data-testid="copy-ips-button"
                          >
                            <Copy className="mr-2" size={16} />
                            Copiar todas las IPs
                          </Button>
                          <Button
                            onClick={handleDeleteAllVisitors}
                            disabled={!visitors || visitors.length === 0 || deleteAllVisitorsMutation.isPending}
                            variant="destructive"
                            size="sm"
                            data-testid="delete-all-visitors-button"
                          >
                            <UserX className="mr-2" size={16} />
                            {deleteAllVisitorsMutation.isPending ? 'Eliminando...' : 'Eliminar todas'}
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">
                            IPs (listas para copiar):
                          </label>
                          <textarea
                            value={visitors.slice(0, 30).map(visitor => visitor.ipAddress).join('\n')}
                            readOnly
                            className="w-full h-40 p-3 text-sm font-mono border rounded-md bg-white resize-none focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            data-testid="ip-list-textarea"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">
                            Referencia (IP - Visitas):
                          </label>
                          <div className="h-40 p-3 border rounded-md bg-gray-50 overflow-y-auto">
                            <div className="space-y-1 text-sm">
                              {visitors.slice(0, 30).map((visitor) => {
                                const suspicious = getSuspiciousLevel(visitor.visitCount);
                                return (
                                  <div key={visitor.id} className="flex justify-between items-center">
                                    <span className="font-mono">{visitor.ipAddress}</span>
                                    <Badge 
                                      variant={suspicious.level === 'high' ? 'destructive' : suspicious.level === 'medium' ? 'default' : 'secondary'}
                                      className="text-xs"
                                    >
                                      {visitor.visitCount} visitas
                                    </Badge>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-green-600 mt-2">
                        💡 Selecciona todo el contenido de la casilla izquierda (Ctrl+A) y copia (Ctrl+C) para obtener solo las IPs
                      </p>
                    </div>
                    
                    <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-medium text-blue-800 mb-2">Análisis detallado (más visitas primero)</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-blue-700">
                        <div>🔴 Alto: 50+ visitas</div>
                        <div>🟡 Medio: 20-49 visitas</div>
                        <div>🟠 Bajo: 10-19 visitas</div>
                        <div>⚪ Normal: menos de 10 visitas</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {visitors.slice(0, 30).map((visitor) => {
                        const suspicious = getSuspiciousLevel(visitor.visitCount);
                        const SuspiciousIcon = suspicious.icon;
                        return (
                          <div key={visitor.id} className={`${suspicious.color} p-4 rounded-lg border-2 transition-all hover:shadow-md`}>
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2 flex-1">
                                <SuspiciousIcon className={`${suspicious.iconColor} flex-shrink-0`} size={16} />
                                <div className="font-mono text-sm font-medium text-gray-800">
                                  {visitor.ipAddress}
                                </div>
                                <Badge 
                                  variant={suspicious.level === 'high' ? 'destructive' : suspicious.level === 'medium' ? 'default' : 'secondary'}
                                  className="font-bold"
                                >
                                  {visitor.visitCount} visitas
                                </Badge>
                              </div>
                              <Button
                                onClick={() => handleDeleteVisitor(visitor.id, visitor.ipAddress)}
                                disabled={deleteVisitorMutation.isPending}
                                variant="ghost"
                                size="sm"
                                className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 h-6 w-6"
                                data-testid={`delete-visitor-${visitor.id}`}
                                aria-label={`Eliminar visitante ${visitor.ipAddress}`}
                              >
                                <X size={14} />
                              </Button>
                            </div>
                            <div className="text-xs text-gray-500 space-y-1">
                              <div>Primera: {new Date(visitor.firstVisit).toLocaleDateString('es-ES', { 
                                day: '2-digit', 
                                month: '2-digit', 
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}</div>
                              <div>Última: {new Date(visitor.lastVisit).toLocaleDateString('es-ES', { 
                                day: '2-digit', 
                                month: '2-digit', 
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}</div>
                              {visitor.userAgent && (
                                <div className="truncate" title={visitor.userAgent}>
                                  {visitor.userAgent.substring(0, 40)}...
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {visitors.length > 30 && (
                      <div className="text-center text-sm text-gray-500 mt-4">
                        Mostrando las 30 IPs con más actividad de {visitors.length} total
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Users size={48} className="mx-auto mb-4 text-gray-300" />
                    <p>No hay visitantes registrados</p>
                  </div>
                )
              )}
            </CardContent>
          </Card>

          {/* Download Card */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-xl">
                <Download className="mr-2 text-blue-600" size={24} />
                Descargar Tarjetas de Hoy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-medium text-gray-800 mb-2">Formato de descarga:</h3>
                  <code className="text-sm bg-white p-2 rounded border block">
                    123123123123123:02:33:333<br/>
                    123123123123123:02:33:333<br/>
                    123123123123123:02:33:333
                  </code>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-700">
                      Total de tarjetas de hoy: <strong>{todaysCards.length}</strong>
                    </p>
                    <p className="text-sm text-gray-500">
                      Archivo: cards-{new Date().toISOString().split('T')[0]}.txt
                    </p>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      onClick={() => downloadTodaysCards(todaysCards)}
                      disabled={todaysCards.length === 0}
                      className="min-w-[140px]"
                      data-testid="download-button"
                    >
                      <Download className="mr-2" size={16} />
                      Descargar
                    </Button>
                    
                    <Button 
                      onClick={handleDeleteAllCards}
                      disabled={!sentCards || sentCards.length === 0 || deleteAllCardsMutation.isPending}
                      variant="destructive"
                      className="min-w-[140px]"
                      data-testid="delete-all-button"
                    >
                      <Trash2 className="mr-2" size={16} />
                      {deleteAllCardsMutation.isPending ? 'Eliminando...' : 'Eliminar Todo'}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Today's Cards List */}
          {todaysCards.length > 0 && (
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <FileText className="mr-2 text-green-600" size={24} />
                  Tarjetas de Hoy ({todaysCards.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {todaysCards.map((card, index) => (
                    <div key={card.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                      <div className="font-mono text-sm text-gray-800">
                        {extractCardData(card)}
                      </div>
                      <Button
                        onClick={() => handleDeleteCard(card.id)}
                        disabled={deleteCardMutation.isPending}
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        data-testid={`delete-card-${card.id}`}
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* No Data Card */}
          {todaysCards.length === 0 && (
            <Card className="shadow-lg">
              <CardContent className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <FileText size={48} className="mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-700 mb-2">
                  No hay tarjetas hoy
                </h3>
                <p className="text-gray-500">
                  Las tarjetas procesadas hoy aparecerán aquí para descargar
                </p>
              </CardContent>
            </Card>
          )}

        </div>
      </div>
    </div>
  );
}