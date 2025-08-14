import { Card, CardContent } from "@/components/ui/card"
import { Heart, Zap } from "lucide-react"

export default function DesignPhilosophySection() {
  return (
    <section className="w-full py-16 lg:py-24 bg-gradient-to-br from-red-50 via-white to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Design Philosophy */}
        <Card className="bg-gradient-to-r from-red-600 to-red-700 text-white shadow-2xl">
          <CardContent className="p-8 lg:p-12">
            <div className="text-center space-y-6">
              <h3 className="text-2xl lg:text-3xl font-bold">Tasarım Felsefemiz</h3>
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="space-y-3">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                    <Heart className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-lg">Anlamlı Tasarım</h4>
                  <p className="text-red-100 text-sm leading-relaxed">
                    Milli takım ruhu, futbol tutkusu ve TFF'nin değerleriyle her ürün bir hikaye anlatır. Günlük hayatta
                    giyilebilir, stil sahibi futbol kültürü ürünleri.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                    <Zap className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-lg">Premium Kalite</h4>
                  <p className="text-red-100 text-sm leading-relaxed">
                    Sürdürülebilir malzemeler, etik üretim süreçleri ve uzun ömürlü kullanım için tasarlanmış ürünler
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-2xl">⚽</span>
                  </div>
                  <h4 className="font-bold text-lg">Futbol Odaklı</h4>
                  <p className="text-red-100 text-sm leading-relaxed">
                    Her satın alma TFF'nin futbol faaliyetlerine katkı sağlar, Türk futbolunun geleceğini destekler
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
