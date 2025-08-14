"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Calculator, TrendingUp, Users, Building2, GraduationCap, Settings, Save } from "lucide-react"
import WWFCaseStudySection from "./wwf-case-study-section"

interface ScholarshipValues {
  lise: number
  universite: number
  yuksekLisans: number
  doktora: number
  ustunBasari: number
  yemek: number
  ulasim: number
  kirtasiye: number
}

interface B2BParams {
  hedefKurumSayisi: number
  hedefCalisanSayisi: number
  ortalamaKisiBasiFiyat: number
  tevGelirOrani: number
}

interface B2CParams {
  onlineSatisAdedi: number
  onlineOrtalamaFiyat: number
  onlineTevOrani: number
  etkinlikSatisAdedi: number
  etkinlikIskonto: number
}

const defaultScholarships: ScholarshipValues = {
  lise: 2200,
  universite: 4500,
  yuksekLisans: 6750,
  doktora: 9000,
  ustunBasari: 9000,
  yemek: 1000,
  ulasim: 700,
  kirtasiye: 400,
}

const defaultB2B: B2BParams = {
  hedefKurumSayisi: 10,
  hedefCalisanSayisi: 2000,
  ortalamaKisiBasiFiyat: 2500,
  tevGelirOrani: 12.5,
}

const defaultB2C: B2CParams = {
  onlineSatisAdedi: 5000,
  onlineOrtalamaFiyat: 1000,
  onlineTevOrani: 11,
  etkinlikSatisAdedi: 2000,
  etkinlikIskonto: 60,
}

export default function TEVCalculator() {
  const [scholarships, setScholarships] = useState<ScholarshipValues>(defaultScholarships)
  const [b2bParams, setB2BParams] = useState<B2BParams>(defaultB2B)
  const [b2cParams, setB2CParams] = useState<B2CParams>(defaultB2C)
  const [showScholarshipSettings, setShowScholarshipSettings] = useState(false)
  const [showB2BSettings, setShowB2BSettings] = useState(false)
  const [showB2CSettings, setShowB2CSettings] = useState(false)

  // Calculations
  const b2bRevenue =
    (b2bParams.hedefKurumSayisi *
      b2bParams.hedefCalisanSayisi *
      b2bParams.ortalamaKisiBasiFiyat *
      b2bParams.tevGelirOrani) /
    100

  const onlineRevenue = (b2cParams.onlineSatisAdedi * b2cParams.onlineOrtalamaFiyat * b2cParams.onlineTevOrani) / 100

  // Etkinlik hesaplaması: TEV alış fiyatı = online fiyat * (100 - iskonto oranı) / 100
  // Kâr = online fiyat - TEV alış fiyatı
  const tevAlisFiyati = (b2cParams.onlineOrtalamaFiyat * (100 - b2cParams.etkinlikIskonto)) / 100
  const etkinlikKar = b2cParams.onlineOrtalamaFiyat - tevAlisFiyati
  const etkinlikRevenue = b2cParams.etkinlikSatisAdedi * etkinlikKar

  const totalRevenue = b2bRevenue + onlineRevenue + etkinlikRevenue

  // Scholarship Impact Calculations - Her burs türü için yıllık maliyet hesaplanıp toplam gelire bölünüyor
  const calculateScholarshipImpact = () => {
    const monthlyScholarships = {
      lise: Math.floor(totalRevenue / (scholarships.lise * 12)),
      universite: Math.floor(totalRevenue / (scholarships.universite * 12)),
      yuksekLisans: Math.floor(totalRevenue / (scholarships.yuksekLisans * 12)),
      doktora: Math.floor(totalRevenue / (scholarships.doktora * 12)),
      ustunBasari: Math.floor(totalRevenue / (scholarships.ustunBasari * 12)),
    }

    const supportScholarships = {
      yemek: Math.floor(totalRevenue / (scholarships.yemek * 12)),
      ulasim: Math.floor(totalRevenue / (scholarships.ulasim * 12)),
      kirtasiye: Math.floor(totalRevenue / (scholarships.kirtasiye * 12)),
    }

    return { monthlyScholarships, supportScholarships }
  }

  const impact = calculateScholarshipImpact()

  const handleSaveScholarships = () => {
    setShowScholarshipSettings(false)
  }

  return (
    <section
      data-section="calculator"
      className="w-full py-16 lg:py-24 bg-gradient-to-br from-red-50 via-white to-orange-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 space-y-6">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-100 to-orange-100 text-red-800 px-6 py-3 rounded-full text-sm font-semibold border border-red-200">
            <Calculator className="w-5 h-5" />
            <span>TEV Gelir ve Etki Hesaplayıcısı</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            <span className="text-red-600">Potansiyel Gelir</span> ve{" "}
            <span className="text-orange-600">Eğitim Etkisi</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            İş modelimizin TEV'e sağlayacağı geliri ve bu gelirle desteklenebilecek burs sayısını hesaplayın
          </p>
        </div>

        {/* Revenue Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6 text-center">
              <Building2 className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">B2B Geliri</h3>
              <p className="text-2xl font-bold text-blue-600">₺{b2bRevenue.toLocaleString("tr-TR")}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardContent className="p-6 text-center">
              <Users className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Online Satış</h3>
              <p className="text-2xl font-bold text-purple-600">₺{onlineRevenue.toLocaleString("tr-TR")}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-6 text-center">
              <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Etkinlik Geliri</h3>
              <p className="text-2xl font-bold text-green-600">₺{etkinlikRevenue.toLocaleString("tr-TR")}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-orange-100 border-red-200">
            <CardContent className="p-6 text-center">
              <GraduationCap className="w-8 h-8 text-red-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Toplam TEV Geliri</h3>
              <p className="text-3xl font-bold text-red-600">₺{totalRevenue.toLocaleString("tr-TR")}</p>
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
                  B2B Model Parametreleri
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
                      <Label htmlFor="hedefKurum">Hedef Kurum Sayısı</Label>
                      <Input
                        id="hedefKurum"
                        type="number"
                        value={b2bParams.hedefKurumSayisi}
                        onChange={(e) => setB2BParams({ ...b2bParams, hedefKurumSayisi: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div>
                      <Label htmlFor="hedefCalisan">Ortalama Çalışan Sayısı</Label>
                      <Input
                        id="hedefCalisan"
                        type="number"
                        value={b2bParams.hedefCalisanSayisi}
                        onChange={(e) => setB2BParams({ ...b2bParams, hedefCalisanSayisi: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div>
                      <Label htmlFor="ortKisiBasiFiyat">Ortalama Kişi Başı Fiyat (₺)</Label>
                      <Input
                        id="ortKisiBasiFiyat"
                        type="number"
                        value={b2bParams.ortalamaKisiBasiFiyat}
                        onChange={(e) => setB2BParams({ ...b2bParams, ortalamaKisiBasiFiyat: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div>
                      <Label htmlFor="tevGelirOrani">TEV Gelir Oranı (%)</Label>
                      <Input
                        id="tevGelirOrani"
                        type="number"
                        step="0.1"
                        value={b2bParams.tevGelirOrani}
                        onChange={(e) => setB2BParams({ ...b2bParams, tevGelirOrani: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Hedef Kurum:</span>
                    <span className="font-semibold">{b2bParams.hedefKurumSayisi}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Ortalama Çalışan:</span>
                    <span className="font-semibold">{b2bParams.hedefCalisanSayisi.toLocaleString("tr-TR")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Kişi Başı Fiyat:</span>
                    <span className="font-semibold">₺{b2bParams.ortalamaKisiBasiFiyat.toLocaleString("tr-TR")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">TEV Gelir Oranı:</span>
                    <span className="font-semibold">%{b2bParams.tevGelirOrani}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>B2B Toplam Gelir:</span>
                    <span className="text-blue-600">₺{b2bRevenue.toLocaleString("tr-TR")}</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* B2C Parameters */}
          <Card className="border-2 border-purple-200">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  B2C Model Parametreleri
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
                  <h4 className="font-semibold text-gray-900 mb-3">Online Satışlar - Reflect Studio</h4>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <Label htmlFor="onlineSatis">Satış Adedi</Label>
                      <Input
                        id="onlineSatis"
                        type="number"
                        value={b2cParams.onlineSatisAdedi}
                        onChange={(e) => setB2CParams({ ...b2cParams, onlineSatisAdedi: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div>
                      <Label htmlFor="onlineFiyat">Ortalama Fiyat (₺)</Label>
                      <Input
                        id="onlineFiyat"
                        type="number"
                        value={b2cParams.onlineOrtalamaFiyat}
                        onChange={(e) => setB2CParams({ ...b2cParams, onlineOrtalamaFiyat: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div className="col-span-2">
                      <Label htmlFor="onlineOran">TEV Lisans Oranı (%)</Label>
                      <Input
                        id="onlineOran"
                        type="number"
                        step="0.1"
                        value={b2cParams.onlineTevOrani}
                        onChange={(e) => setB2CParams({ ...b2cParams, onlineTevOrani: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                  </div>

                  <Separator />
                  <h4 className="font-semibold text-gray-900 mb-3">Etkinlik Satışları - TEV</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="etkinlikSatis">Satış Adedi</Label>
                      <Input
                        id="etkinlikSatis"
                        type="number"
                        value={b2cParams.etkinlikSatisAdedi}
                        onChange={(e) => setB2CParams({ ...b2cParams, etkinlikSatisAdedi: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div>
                      <Label htmlFor="etkinlikFiyat">Ortalama Fiyat (₺)</Label>
                      <Input
                        id="etkinlikFiyat"
                        type="number"
                        value={b2cParams.onlineOrtalamaFiyat}
                        disabled
                        className="bg-gray-100"
                      />
                      <p className="text-xs text-gray-500 mt-1">Online fiyatından otomatik alınır</p>
                    </div>
                    <div>
                      <Label htmlFor="etkinlikIskonto">Alım İskonto Oranı (%)</Label>
                      <Input
                        id="etkinlikIskonto"
                        type="number"
                        value={b2cParams.etkinlikIskonto}
                        onChange={(e) => setB2CParams({ ...b2cParams, etkinlikIskonto: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div>
                      <Label htmlFor="tevAlisFiyati">TEV Alış Fiyatı (₺)</Label>
                      <Input id="tevAlisFiyati" type="number" value={tevAlisFiyati} disabled className="bg-gray-100" />
                      <p className="text-xs text-gray-500 mt-1">%60 iskonto = %40 fiyatına alım</p>
                    </div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                    <p className="text-sm text-green-800">
                      <span className="font-semibold">Etkinlik Kârı:</span> ₺{etkinlikKar.toLocaleString("tr-TR")}{" "}
                      (Satış: ₺{b2cParams.onlineOrtalamaFiyat} - Alış: ₺{tevAlisFiyati})
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Online Gelir:</span>
                    <span className="font-semibold text-purple-600">₺{onlineRevenue.toLocaleString("tr-TR")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Etkinlik Gelir:</span>
                    <span className="font-semibold text-green-600">₺{etkinlikRevenue.toLocaleString("tr-TR")}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>TEV Alış Fiyatı:</span>
                    <span>₺{tevAlisFiyati.toLocaleString("tr-TR")}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Etkinlik Kârı:</span>
                    <span>₺{etkinlikKar.toLocaleString("tr-TR")}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>B2C Toplam Gelir:</span>
                    <span className="text-purple-600">
                      ₺{(onlineRevenue + etkinlikRevenue).toLocaleString("tr-TR")}
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Scholarship Impact */}
        <Card className="border-2 border-orange-200 mb-8">
          <CardHeader className="bg-gradient-to-r from-orange-50 to-red-100">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-orange-600" />
                Burs Etkisi Hesaplaması
              </CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowScholarshipSettings(!showScholarshipSettings)}
                className="border-orange-200 text-orange-600 hover:bg-orange-50"
              >
                <Settings className="w-4 h-4" />
                Burs Değerlerini Düzenle
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {showScholarshipSettings ? (
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Eğitim ve Başarı Bursları (Aylık)</h4>
                  <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                    <div>
                      <Label htmlFor="lise">Lise Bursu (₺)</Label>
                      <Input
                        id="lise"
                        type="number"
                        value={scholarships.lise}
                        onChange={(e) => setScholarships({ ...scholarships, lise: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div>
                      <Label htmlFor="universite">Üniversite Bursu (₺)</Label>
                      <Input
                        id="universite"
                        type="number"
                        value={scholarships.universite}
                        onChange={(e) => setScholarships({ ...scholarships, universite: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div>
                      <Label htmlFor="yuksekLisans">Yüksek Lisans (₺)</Label>
                      <Input
                        id="yuksekLisans"
                        type="number"
                        value={scholarships.yuksekLisans}
                        onChange={(e) => setScholarships({ ...scholarships, yuksekLisans: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div>
                      <Label htmlFor="doktora">Doktora (₺)</Label>
                      <Input
                        id="doktora"
                        type="number"
                        value={scholarships.doktora}
                        onChange={(e) => setScholarships({ ...scholarships, doktora: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div>
                      <Label htmlFor="ustunBasari">Üstün Başarı (₺)</Label>
                      <Input
                        id="ustunBasari"
                        type="number"
                        value={scholarships.ustunBasari}
                        onChange={(e) => setScholarships({ ...scholarships, ustunBasari: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Tamamlayıcı Burslar (Aylık)</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="yemek">Yemek Desteği (₺)</Label>
                      <Input
                        id="yemek"
                        type="number"
                        value={scholarships.yemek}
                        onChange={(e) => setScholarships({ ...scholarships, yemek: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div>
                      <Label htmlFor="ulasim">Ulaşım Desteği (₺)</Label>
                      <Input
                        id="ulasim"
                        type="number"
                        value={scholarships.ulasim}
                        onChange={(e) => setScholarships({ ...scholarships, ulasim: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                    <div>
                      <Label htmlFor="kirtasiye">Kırtasiye Desteği (₺)</Label>
                      <Input
                        id="kirtasiye"
                        type="number"
                        value={scholarships.kirtasiye}
                        onChange={(e) => setScholarships({ ...scholarships, kirtasiye: Number(e.target.value) })}
                        onFocus={(e) => e.target.select()}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button
                    onClick={handleSaveScholarships}
                    className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Burs Değerlerini Kaydet
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">
                    Bu gelirle desteklenebilecek yıllık burs sayıları:
                  </h4>
                  <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                    {Object.entries(impact.monthlyScholarships).map(([key, value]) => {
                      const labels = {
                        lise: "Lise Bursu",
                        universite: "Üniversite Bursu",
                        yuksekLisans: "Yüksek Lisans",
                        doktora: "Doktora Bursu",
                        ustunBasari: "Üstün Başarı",
                      }
                      return (
                        <div
                          key={key}
                          className="text-center p-4 bg-gradient-to-br from-red-50 to-orange-50 rounded-lg border border-red-200"
                        >
                          <div className="text-2xl font-bold text-red-600">{value}</div>
                          <div className="text-sm text-gray-600">{labels[key as keyof typeof labels]}</div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Tamamlayıcı Destek Kapasitesi:</h4>
                  <div className="grid grid-cols-3 gap-4">
                    {Object.entries(impact.supportScholarships).map(([key, value]) => {
                      const labels = {
                        yemek: "Yemek Desteği",
                        ulasim: "Ulaşım Desteği",
                        kirtasiye: "Kırtasiye Desteği",
                      }
                      return (
                        <div
                          key={key}
                          className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200"
                        >
                          <div className="text-2xl font-bold text-green-600">{value}</div>
                          <div className="text-sm text-gray-600">{labels[key as keyof typeof labels]}</div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h5 className="font-semibold text-blue-900 mb-2">Hesaplama Yöntemi:</h5>
                  <p className="text-sm text-blue-800">
                    Her burs türü için:{" "}
                    <span className="font-mono">Toplam TEV Geliri ÷ (Aylık Burs Tutarı × 12 ay)</span>
                  </p>
                  <p className="text-xs text-blue-600 mt-1">
                    Örnek: ₺{totalRevenue.toLocaleString("tr-TR")} ÷ (₺{scholarships.universite.toLocaleString("tr-TR")}{" "}
                    × 12) = {impact.monthlyScholarships.universite} üniversite bursu
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Summary */}
        <Card className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Özet Etki Raporu</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-yellow-400">₺{totalRevenue.toLocaleString("tr-TR")}</div>
                <div className="text-gray-300">Toplam TEV Geliri</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400">{impact.monthlyScholarships.universite}</div>
                <div className="text-gray-300">Üniversite Bursu (Yıllık)</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400">{impact.monthlyScholarships.lise}</div>
                <div className="text-gray-300">Lise Bursu (Yıllık)</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <WWFCaseStudySection />
      </div>
    </section>
  )
}
