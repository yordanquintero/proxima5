import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Calendar, CreditCard, Clock } from "lucide-react";
import type { SentCard } from "@shared/schema";

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

function formatCardType(cardType: string) {
  const types: Record<string, string> = {
    'vanillagift': 'VanillaGift',
    'vanillaprepaid': 'VanillaPrepaid',
    'perfectgiftca': 'PerfectGiftCA',
    'myprepaidcenter': 'MyPrepaidCenter',
    'giftcardmall': 'GiftCardMall',
    'cardbalanceau': 'CardBalanceAU',
    'balancenow': 'BalanceNow',
    'walmart': 'Walmart',
    'amex': 'Amex',
    'omni': 'Omni'
  };
  return types[cardType] || cardType;
}

export default function SentCardsHistory() {
  const { data: sentCards, isLoading, error } = useQuery<SentCard[]>({
    queryKey: ["/api/sent-cards"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Historial de Tarjetas Enviadas
          </h1>
          <div className="text-center text-gray-600">Cargando...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Historial de Tarjetas Enviadas
          </h1>
          <div className="text-center text-red-600">Error cargando datos</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Historial de Tarjetas Enviadas a Telegram
          </h1>
          <p className="text-gray-600">
            Registro completo de todas las tarjetas procesadas y enviadas
          </p>
          <Badge variant="secondary" className="mt-2">
            Total: {sentCards?.length || 0} tarjetas
          </Badge>
        </div>

        <div className="grid gap-6">
          {sentCards && sentCards.length > 0 ? (
            sentCards.map((card) => (
              <Card key={card.id} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <CardTitle className="flex items-center text-lg">
                      <CreditCard className="mr-2 text-blue-600" size={20} />
                      {formatCardType(card.cardType)}
                    </CardTitle>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="mr-1" size={16} />
                      {formatDate(card.sentAt.toString())}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-600">Número de Tarjeta</label>
                        <p className="font-mono text-sm bg-gray-100 p-2 rounded">
                          {card.cardNumber}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Vencimiento</label>
                        <p className="font-mono text-sm bg-gray-100 p-2 rounded">
                          {card.expiryMonth}/{card.expiryYear}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Código de Seguridad</label>
                        <p className="font-mono text-sm bg-gray-100 p-2 rounded">
                          {card.securityCode}
                        </p>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-600 flex items-center mb-2">
                        <Clock className="mr-1" size={16} />
                        Mensaje Enviado a Telegram
                      </label>
                      <div className="bg-gray-50 border-l-4 border-blue-500 p-3 rounded">
                        <pre className="text-sm whitespace-pre-wrap font-mono text-gray-800">
                          {card.telegramMessage}
                        </pre>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="text-center py-12">
              <CardContent>
                <p className="text-gray-500 text-lg">
                  No hay tarjetas enviadas aún
                </p>
                <p className="text-gray-400 text-sm mt-2">
                  Las tarjetas aparecerán aquí cuando sean procesadas
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}