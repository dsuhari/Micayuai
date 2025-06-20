import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { ShoppingCart, User, Video, Calendar, Euro, Eye } from "lucide-react";
import { type Purchase, type Customer, type Video as VideoType } from "@shared/schema";
import { useLanguage } from "@/contexts/LanguageContext";
import DifficultyIndicator from "./difficulty-indicator";

interface PurchaseWithDetails extends Purchase {
  customer?: Customer;
  video?: VideoType;
}

export default function PurchaseManagement() {
  const { t } = useLanguage();
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(null);
  const [selectedVideoId, setSelectedVideoId] = useState<number | null>(null);

  const { data: purchases = [], isLoading: purchasesLoading } = useQuery<Purchase[]>({
    queryKey: ["/api/purchases"],
  });

  const { data: customers = [] } = useQuery<Customer[]>({
    queryKey: ["/api/customers"],
  });

  const { data: videos = [] } = useQuery<VideoType[]>({
    queryKey: ["/api/videos"],
  });

  // Combine purchase data with customer and video details
  const purchasesWithDetails: PurchaseWithDetails[] = purchases.map(purchase => ({
    ...purchase,
    customer: customers.find(c => c.id === purchase.customerId),
    video: videos.find(v => v.id === purchase.videoId),
  }));

  // Filter purchases based on selected customer or video
  const filteredPurchases = purchasesWithDetails.filter(purchase => {
    if (selectedCustomerId && purchase.customerId !== selectedCustomerId) return false;
    if (selectedVideoId && purchase.videoId !== selectedVideoId) return false;
    return true;
  });

  // Calculate statistics
  const totalRevenue = purchasesWithDetails.reduce((sum, purchase) => 
    sum + parseFloat(purchase.purchasePrice || "0"), 0
  );

  const uniqueCustomers = new Set(purchasesWithDetails.map(p => p.customerId)).size;
  const uniqueVideos = new Set(purchasesWithDetails.map(p => p.videoId)).size;

  if (purchasesLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Käufe werden geladen...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Verkaufsstatistiken</h2>
          <p className="text-gray-600 mt-1">
            Übersicht über alle Käufe und Umsätze
          </p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <ShoppingCart className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Gesamte Käufe</p>
                <p className="text-2xl font-bold text-gray-900">{purchases.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Euro className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Gesamtumsatz</p>
                <p className="text-2xl font-bold text-gray-900">€{totalRevenue.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <User className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Zahlende Kunden</p>
                <p className="text-2xl font-bold text-gray-900">{uniqueCustomers}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Video className="h-8 w-8 text-orange-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Verkaufte Videos</p>
                <p className="text-2xl font-bold text-gray-900">{uniqueVideos}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4 flex-wrap">
        <select
          value={selectedCustomerId || ""}
          onChange={(e) => setSelectedCustomerId(e.target.value ? parseInt(e.target.value) : null)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Alle Kunden</option>
          {customers.map(customer => (
            <option key={customer.id} value={customer.id}>
              {customer.name} ({customer.email})
            </option>
          ))}
        </select>

        <select
          value={selectedVideoId || ""}
          onChange={(e) => setSelectedVideoId(e.target.value ? parseInt(e.target.value) : null)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Alle Videos</option>
          {videos.map(video => (
            <option key={video.id} value={video.id}>
              {video.title}
            </option>
          ))}
        </select>

        {(selectedCustomerId || selectedVideoId) && (
          <Button
            variant="outline"
            onClick={() => {
              setSelectedCustomerId(null);
              setSelectedVideoId(null);
            }}
          >
            Filter zurücksetzen
          </Button>
        )}
      </div>

      {/* Purchases List */}
      {filteredPurchases.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {purchases.length === 0 ? "Noch keine Käufe" : "Keine Käufe gefunden"}
            </h3>
            <p className="text-gray-600">
              {purchases.length === 0 
                ? "Sobald Kunden Videos kaufen, werden sie hier angezeigt" 
                : "Versuchen Sie, die Filter zu ändern"
              }
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Käufe ({filteredPurchases.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredPurchases.map((purchase) => (
                <div key={purchase.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-gray-900">
                          {purchase.video?.title || `Video ID: ${purchase.videoId}`}
                        </h4>
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          €{purchase.purchasePrice}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>
                            {purchase.customer?.name || "Unbekannter Kunde"} 
                            ({purchase.customer?.email || "Keine E-Mail"})
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {new Date(purchase.purchasedAt).toLocaleDateString('de-DE', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        
                        {purchase.paymentId && (
                          <div className="flex items-center gap-2">
                            <Eye className="w-4 h-4" />
                            <span className="font-mono text-xs">
                              PayPal: {purchase.paymentId}
                            </span>
                          </div>
                        )}
                      </div>

                      {purchase.customer?.company && (
                        <div className="mt-2 text-sm text-gray-500">
                          Firma: {purchase.customer.company}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}