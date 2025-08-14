import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Users, CheckCircle, Shield, Settings } from "lucide-react"

export default function BusinessModelSection() {
  return (
    <section
      data-section="business-model"
      className="w-full py-16 lg:py-24 bg-gradient-to-br from-red-50 via-white to-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-100 to-white text-red-800 px-6 py-3 rounded-full text-sm font-semibold border border-red-200">
            <span className="text-lg">⚽</span>
            <span>TFF x Reflect Studio – Hibrit İş Birliği Modeli</span>
          </div>

          <div className="space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              <span className="text-red-600">İki ayrı model.</span> Aynı amaç.
            </h2>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Türkiye Futbol Federasyonu için sürdürülebilir bir gelir modeli.
            </p>
          </div>
        </div>

        {/* Two Models Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* MODEL 1 - B2B */}
          <Card className="relative overflow-hidden border-2 border-red-200 bg-gradient-to-br from-red-50 to-white shadow-xl hover:shadow-2xl transition-all duration-300 group">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-600 to-red-700"></div>
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <Badge className="bg-red-100 text-red-800 hover:bg-red-200 mb-2">MODEL 1</Badge>
                  <h3 className="text-2xl font-bold text-gray-900">TFF Satışları </h3>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm">⚽</span>
                  </div>
                  <h4 className="font-bold text-gray-900">
                    TFF'nin Reflect Studio'dan Ürün Alım Fiyatları (KDV Hariç):
                  </h4>
                </div>
                <div className="space-y-2 ml-8">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Uzun Kollu Retro / Forma:</span>
                      <span className="font-semibold">₺685</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Uzun Kollu Retro / Pamuklu Pike:</span>
                      <span className="font-semibold">₺925</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Kısa Kollu Retro / Forma:</span>
                      <span className="font-semibold">₺625</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Kısa Kollu Retro / Pamuklu Pike:</span>
                      <span className="font-semibold">₺865</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Hoodie:</span>
                      <span className="font-semibold">₺975</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">T-shirt:</span>
                      <span className="font-semibold">₺550</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Eşofman Altı:</span>
                      <span className="font-semibold">₺925</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Şapka:</span>
                      <span className="font-semibold">₺395</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Yağmurluk:</span>
                      <span className="font-semibold">₺1.670</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Çorap:</span>
                      <span className="font-semibold">₺95</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* TFF Responsibilities */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 text-sm">📋</span>
                  </div>
                  <h4 className="font-bold text-gray-900">Süreç:</h4>
                </div>
                <div className="space-y-2 ml-8">
                  {[
                    "Tüm ürün grupları için Reflect Studio'dan B2B fiyat üzerinden alım",
                    "Teklif tablosu tüm ürün gruplarını kapsar",
                    "Tüm ürünlerin teknik detayları (PSF) ortak hazırlanır ve onaylanır",
                    "Ödeme vadesi: Mal teslimi +30 gün",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Revenue */}
            </CardContent>
          </Card>

          {/* MODEL 2 - Reflect Studio Satışları */}
          <Card className="relative overflow-hidden border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-white shadow-xl hover:shadow-2xl transition-all duration-300 group">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 to-red-500"></div>
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-200 mb-2">MODEL 2</Badge>
                  <h3 className="text-2xl font-bold text-gray-900">Reflect Studio Satışları</h3>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">💰</span>
                  <h4 className="font-bold text-gray-900">TFF Geliri:</h4>
                </div>
                <div className="space-y-1 text-sm text-gray-700">
                  <p>
                    <span className="font-semibold text-green-700">Reflect Studio satışlarından %10 lisans payı</span>
                  </p>
                  <p>Sıfır operasyonel yük, sadece lisans geliri</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm">🏪</span>
                  </div>
                  <h4 className="font-bold text-gray-900">Satış Kanalları:</h4>
                </div>
                <div className="space-y-2 ml-8">
                  {[
                    "Reflect kendi kanalları (perakende veya toptan) üzerinden satış",
                    "Türkiye ve yurtdışı satışlar dahil",
                    "TFF lisansı kapsamında, onaylı markalama ile",
                    "Onaylı koleksiyon çerçevesinde yapılır",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Market Data */}
            </CardContent>
          </Card>
        </div>

        {/* Hybrid Model Summary */}
        <div className="mb-16">
          <Card className="bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-2xl border-0">
            
          </Card>
        </div>
      </div>
    </section>
  )
}
