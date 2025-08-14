"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Calculator, Users, Building2, Trophy, Settings, TrendingUp, Percent } from "lucide-react"

interface B2BParams {
  uzunKolluRetroAdet: number
  kisaKolluRetroAdet: number
  hoodieAdet: number
  tshirtAdet: number
  esofmanAdet: number
  sapkaAdet: number
  yagmurlukAdet: number
  corapAdet: number
  markup: number // Added markup parameter
}

interface B2CParams {
  reflectSatisAdedi: number
  reflectOrtalamaFiyat: number
  reflectTffOrani: number
}

// TFF B2B fiyatları (KDV hariç)
const B2B_PRICES = {
  uzunKolluRetro: 925,
  kisaKolluRetro: 865,
  hoodie: 975,
  tshirt: 550,
  esofman: 925,
  sapka: 395,
  yagmurluk: 1670,
  corap: 95,
}

const defaultB2B: B2BParams = {
  uzunKolluRetroAdet: 500,
  kisaKolluRetroAdet: 500,
  hoodieAdet: 500,
  tshirtAdet: 500,
  esofmanAdet: 500,
  sapkaAdet: 500,
  yagmurlukAdet: 500,
  corapAdet: 1000,
  markup: 2.2, // Default markup 2.2x
}

const defaultB2C: B2CParams = {
  reflectSatisAdedi: 5000, // Updated Reflect Studio sales parameters to start with 5000 units
  reflectOrtalamaFiyat: 1850, // Updated Reflect Studio sales parameters to start with 1850 TL average price
  reflectTffOrani: 10,
}

export default function TFFCalculator() {
  const [b2bParams, setB2BParams] = useState<B2BParams>(defaultB2B)
  const [b2cParams, setB2CParams] = useState<B2CParams>(defaultB2C)
  const [showB2BSettings, setShowB2BSettings] = useState(false)
  const [showB2CSettings, setShowB2CSettings] = useState(false)
  const [showMarkupSettings, setShowMarkupSettings] = useState(false) // Added markup settings toggle

  const b2bTotalCost =
    b2bParams.uzunKolluRetroAdet * B2B_PRICES.uzunKolluRetro +
    b2bParams.kisaKolluRetroAdet * B2B_PRICES.kisaKolluRetro +
    b2bParams.hoodieAdet * B2B_PRICES.hoodie +
    b2bParams.tshirtAdet * B2B_PRICES.tshirt +
    b2bParams.esofmanAdet * B2B_PRICES.esofman +
    b2bParams.sapkaAdet * B2B_PRICES.sapka +
    b2bParams.yagmurlukAdet * B2B_PRICES.yagmurluk +
    b2bParams.corapAdet * B2B_PRICES.corap

  const calculatePSF = (b2bPrice: number) => {
    const markupPrice = b2bPrice * b2bParams.markup
    const psfWithVAT = markupPrice * 1.1 // 10% KDV
    return { markupPrice, psfWithVAT }
  }

  const totalPSFRevenue = Object.entries(B2B_PRICES).reduce((total, [key, price]) => {
    const productKey = key as keyof typeof B2B_PRICES
    const adetKey = `${productKey}Adet` as keyof B2BParams
    const adet = b2bParams[adetKey] as number
    const { psfWithVAT } = calculatePSF(price)
    return total + adet * psfWithVAT
  }, 0)

  const tffDirectProfit = totalPSFRevenue - b2bTotalCost * 1.1 // TFF'nin direkt satış kârı (PSF - B2B maliyet + KDV)

  const reflectRevenue =
    (b2cParams.reflectSatisAdedi * b2cParams.reflectOrtalamaFiyat * b2cParams.reflectTffOrani) / 100

  const totalTFFRevenue = reflectRevenue // Reflect satışlarından lisans geliri

  return (
    <section
      data-section="calculator"
      className="w-full py-16 lg:py-24 bg-gradient-to-br from-red-50 via-white to-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 space-y-6">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-100 to-white text-red-800 px-6 py-3 rounded-full text-sm font-semibold border border-red-200">
            <Calculator className="w-5 h-5" />
            <span>TFF Hibrit Model & PSF Hesaplayıcısı</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            <span className="text-red-600">PSF Fiyatlandırma</span> ve <span className="text-red-600">Kâr Analizi</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            B2B fiyatlarından PSF hesaplama, markup analizi ve her iki satış modelinin kârlılık karşılaştırması
          </p>
        </div>

        <Card className="mb-8 border-2 border-orange-200">
          <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Percent className="w-5 h-5 text-orange-600" />
                Markup & PSF Ayarları
              </CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowMarkupSettings(!showMarkupSettings)}
                className="border-orange-200 text-orange-600 hover:bg-orange-50"
              >
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {showMarkupSettings ? (
              <div className="space-y-4">
                <div className="max-w-xs">
                  <Label htmlFor="markup">Markup Çarpanı</Label>
                  <Input
                    id="markup"
                    type="number"
                    step="0.1"
                    value={b2bParams.markup}
                    onChange={(e) => setB2BParams({ ...b2bParams, markup: Number(e.target.value) })}
                    onFocus={(e) => e.target.select()}
                  />
                  <p className="text-xs text-gray-500 mt-1">Örnek: 2.2 = %120 markup</p>
                </div>
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{b2bParams.markup}x</div>
                  <div className="text-sm text-gray-600">Markup Çarpanı</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">%{((b2bParams.markup - 1) * 100).toFixed(0)}</div>
                  <div className="text-sm text-gray-600">Markup Oranı</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">%10</div>
                  <div className="text-sm text-gray-600">KDV Oranı</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Revenue Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6 text-center">
              <Building2 className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">B2B Maliyet</h3>
              <p className="text-2xl font-bold text-blue-600">₺{(b2bTotalCost * 1.1).toLocaleString("tr-TR")}</p>
              <p className="text-xs text-gray-500 mt-1">KDV Dahil</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-6 text-center">
              <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">PSF Toplam</h3>
              <p className="text-2xl font-bold text-green-600">₺{totalPSFRevenue.toLocaleString("tr-TR")}</p>
              <p className="text-xs text-gray-500 mt-1">KDV Dahil</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
            <CardContent className="p-6 text-center">
              <Trophy className="w-8 h-8 text-yellow-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">TFF Brüt Kâr</h3>
              <p className="text-2xl font-bold text-yellow-600">₺{tffDirectProfit.toLocaleString("tr-TR")}</p>
              <p className="text-xs text-gray-500 mt-1">Kendi Satışlarından</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardContent className="p-6 text-center">
              <Users className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Lisans Geliri</h3>
              <p className="text-2xl font-bold text-purple-600">₺{(reflectRevenue * 1.2).toLocaleString("tr-TR")}</p>
              <p className="text-xs text-gray-500 mt-1">20% KDV Dahil</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* B2B Parameters */}
          <Card className="border-2 border-red-200">
            <CardHeader className="bg-gradient-to-r from-red-50 to-red-100">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-red-600" />
                  TFF Alış, Satış, Kâr Hesaplama
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowB2BSettings(!showB2BSettings)}
                  className="border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              {showB2BSettings ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="uzunKolluRetroAdet">Uzun Kollu Retro Forma Adedi</Label>
                      <Input
                        id="uzunKolluRetroAdet"
                        type="number"
                        value={b2bParams.uzunKolluRetroAdet}
                        onChange={(e) => setB2BParams({ ...b2bParams, uzunKolluRetroAdet: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                      <p className="text-xs text-gray-500 mt-1">₺{B2B_PRICES.uzunKolluRetro} / adet</p>
                    </div>
                    <div>
                      <Label htmlFor="kisaKolluRetroAdet">Kısa Kollu Retro Forma Adedi</Label>
                      <Input
                        id="kisaKolluRetroAdet"
                        type="number"
                        value={b2bParams.kisaKolluRetroAdet}
                        onChange={(e) => setB2BParams({ ...b2bParams, kisaKolluRetroAdet: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                      <p className="text-xs text-gray-500 mt-1">₺{B2B_PRICES.kisaKolluRetro} / adet</p>
                    </div>
                    <div>
                      <Label htmlFor="hoodieAdet">Hoodie Adedi</Label>
                      <Input
                        id="hoodieAdet"
                        type="number"
                        value={b2bParams.hoodieAdet}
                        onChange={(e) => setB2BParams({ ...b2bParams, hoodieAdet: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                      <p className="text-xs text-gray-500 mt-1">₺{B2B_PRICES.hoodie} / adet</p>
                    </div>
                    <div>
                      <Label htmlFor="tshirtAdet">T-shirt Adedi</Label>
                      <Input
                        id="tshirtAdet"
                        type="number"
                        value={b2bParams.tshirtAdet}
                        onChange={(e) => setB2BParams({ ...b2bParams, tshirtAdet: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                      <p className="text-xs text-gray-500 mt-1">₺{B2B_PRICES.tshirt} / adet</p>
                    </div>
                    <div>
                      <Label htmlFor="esofmanAdet">Eşofman Altı Adedi</Label>
                      <Input
                        id="esofmanAdet"
                        type="number"
                        value={b2bParams.esofmanAdet}
                        onChange={(e) => setB2BParams({ ...b2bParams, esofmanAdet: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                      <p className="text-xs text-gray-500 mt-1">₺{B2B_PRICES.esofman} / adet</p>
                    </div>
                    <div>
                      <Label htmlFor="sapkaAdet">Şapka Adedi</Label>
                      <Input
                        id="sapkaAdet"
                        type="number"
                        value={b2bParams.sapkaAdet}
                        onChange={(e) => setB2BParams({ ...b2bParams, sapkaAdet: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                      <p className="text-xs text-gray-500 mt-1">₺{B2B_PRICES.sapka} / adet</p>
                    </div>
                    <div>
                      <Label htmlFor="yagmurlukAdet">Yağmurluk Adedi</Label>
                      <Input
                        id="yagmurlukAdet"
                        type="number"
                        value={b2bParams.yagmurlukAdet}
                        onChange={(e) => setB2BParams({ ...b2bParams, yagmurlukAdet: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                      <p className="text-xs text-gray-500 mt-1">₺{B2B_PRICES.yagmurluk} / adet</p>
                    </div>
                    <div>
                      <Label htmlFor="corapAdet">Çorap Adedi</Label>
                      <Input
                        id="corapAdet"
                        type="number"
                        value={b2bParams.corapAdet}
                        onChange={(e) => setB2BParams({ ...b2bParams, corapAdet: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                      <p className="text-xs text-gray-500 mt-1">₺{B2B_PRICES.corap} / adet</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {Object.entries(B2B_PRICES).map(([key, price]) => {
                    const productKey = key as keyof typeof B2B_PRICES
                    const adetKey = `${productKey}Adet` as keyof B2BParams
                    const adet = b2bParams[adetKey] as number
                    const { psfWithVAT } = calculatePSF(price)
                    const productNames = {
                      uzunKolluRetro: "Uzun Kollu Retro Forma / Pamuklu Pike Kumaş",
                      kisaKolluRetro: "Kısa Kollu Retro Forma / Pamuklu Pike Kumaş",
                      hoodie: "Hoodie",
                      tshirt: "T-shirt",
                      esofman: "Eşofman",
                      sapka: "Şapka",
                      yagmurluk: "Yağmurluk",
                      corap: "Çorap",
                    }

                    return (
                      <div key={key} className="border rounded-lg p-3 bg-gray-50">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-semibold text-gray-800">
                            {productNames[productKey]} ({adet} adet)
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-sm">
                          <div>
                            <span className="text-gray-600">B2B:</span>
                            <div className="font-semibold">₺{price}</div>
                          </div>
                          <div>
                            <span className="text-gray-600">PSF:</span>
                            <div className="font-semibold text-green-600">₺{Math.round(psfWithVAT)}</div>
                          </div>
                          <div>
                            <span className="text-gray-600">Kâr/Adet:</span>
                            <div className="font-semibold text-yellow-600">₺{Math.round(psfWithVAT - price * 1.1)}</div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Toplam B2B Maliyet (KDV dahil):</span>
                    <span className="text-blue-600">₺{(b2bTotalCost * 1.1).toLocaleString("tr-TR")}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <span>Toplam PSF Gelir:</span>
                    <span className="text-green-600">₺{totalPSFRevenue.toLocaleString("tr-TR")}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold border-t pt-2">
                    <span>TFF Brüt Kâr:</span>
                    <span className="text-yellow-600">₺{tffDirectProfit.toLocaleString("tr-TR")}</span>
                  </div>
                  <p className="text-xs text-gray-500">*Ödeme vadesi: Mal teslimi +30 gün</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Reflect Studio Sales Parameters */}
          <Card className="border-2 border-purple-200">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  Reflect Studio Satış Parametreleri
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowB2CSettings(!showB2CSettings)}
                  className="border-purple-200 text-purple-600 hover:bg-purple-50"
                >
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              {showB2CSettings ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="reflectSatis">Reflect Satış Adedi</Label>
                      <Input
                        id="reflectSatis"
                        type="number"
                        value={b2cParams.reflectSatisAdedi}
                        onChange={(e) => setB2CParams({ ...b2cParams, reflectSatisAdedi: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div>
                      <Label htmlFor="reflectFiyat">Ortalama Satış Fiyatı (₺)</Label>
                      <Input
                        id="reflectFiyat"
                        type="number"
                        value={b2cParams.reflectOrtalamaFiyat}
                        onChange={(e) => setB2CParams({ ...b2cParams, reflectOrtalamaFiyat: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div className="col-span-2">
                      <Label htmlFor="reflectOran">TFF Lisans Oranı (%)</Label>
                      <Input
                        id="reflectOran"
                        type="number"
                        step="0.1"
                        value={b2cParams.reflectTffOrani}
                        onChange={(e) => setB2CParams({ ...b2cParams, reflectTffOrani: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Satış Adedi:</span>
                    <span className="font-semibold">{b2cParams.reflectSatisAdedi.toLocaleString("tr-TR")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Ortalama Fiyat:</span>
                    <span className="font-semibold">₺{b2cParams.reflectOrtalamaFiyat.toLocaleString("tr-TR")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">TFF Lisans Oranı:</span>
                    <span className="font-semibold">%{b2cParams.reflectTffOrani}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>TFF Lisans Geliri (%20 KDV dahil):</span>
                    <span className="text-purple-600">₺{(reflectRevenue * 1.2).toLocaleString("tr-TR")}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    <span className="font-semibold">💡 Avantaj:</span> Sıfır maliyet - sadece lisans geliri
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-r from-gray-900 to-gray-800 text-white"></Card>
      </div>
    </section>
  )
}
