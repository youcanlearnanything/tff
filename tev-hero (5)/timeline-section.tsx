"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Target, Building2, Users, FileText, Palette, Rocket } from "lucide-react"

interface TimelineItem {
  id: number
  title: string
  date: string
  description: string
  category: "general" | "b2b" | "b2c"
  icon: React.ReactNode
  tag: string
}

const timelineData: TimelineItem[] = [
  {
    id: 1,
    title: "Model Önerisi Onayı ve Tasarım Sürecinin Başlatılması",
    date: "15 Ağustos 2025",
    description: "Baz renk/adet mutabakatı ve tasarım sürecinin başlatılması",
    category: "general",
    icon: <FileText className="w-5 h-5" />,
    tag: "Hukuki altyapı ve ortaklık koşulları",
  },
  {
    id: 2,
    title: "İlk Tasarım Setinin TFF'ye Teslimi",
    date: "20 Ağustos 2025",
    description: "Futbol temalı koleksiyon tasarımlarının ilk sunumu ve geri bildirim alınması",
    category: "b2c",
    icon: <Palette className="w-5 h-5" />,
    tag: "Tasarım geliştirme ve geri bildirim",
  },
  {
    id: 3,
    title: "Tasarımların Kilitlenmesi (Final Onay)",
    date: "25 Ağustos 2025",
    description: "TFF onayı ile tasarımların finalize edilmesi ve üretim planlaması",
    category: "b2c",
    icon: <Target className="w-5 h-5" />,
    tag: "Tasarım tamamlama ve üretim hazırlığı",
  },
  {
    id: 4,
    title: "İspanya Maçı Öncesi/Günü – Futbolcularla Çekim",
    date: "7 Eylül 2025",
    description: "Seçilecek milli takım oyuncularıyla profesyonel çekim (çekim numuneleriyle)",
    category: "general",
    icon: <Users className="w-5 h-5" />,
    tag: "Milli takım oyuncu işbirliği",
  },
  {
    id: 5,
    title: "Ürünlerin Teslimi",
    date: "25 Eylül 2025",
    description: "Üretim tamamlanması ve ürünlerin TFF depolarına teslimi",
    category: "general",
    icon: <Building2 className="w-5 h-5" />,
    tag: "Üretim tamamlama ve lojistik",
  },
  {
    id: 6,
    title: "Lansman (TFF Shop, Reflect Studio Kanalları)",
    date: "1 Ekim 2025",
    description: "Resmi lansman, PR & dijital kampanya yayını, satış kanallarının aktifleştirilmesi",
    category: "b2c",
    icon: <Rocket className="w-5 h-5" />,
    tag: "Pazar lansmanı ve pazarlama",
  },
]

const getCategoryConfig = (category: string) => {
  switch (category) {
    case "general":
      return {
        color: "bg-gray-500",
        bgColor: "bg-gray-50",
        borderColor: "border-gray-200",
        textColor: "text-gray-700",
        badgeColor: "bg-gray-100 text-gray-800",
      }
    case "b2b":
      return {
        color: "bg-blue-500",
        bgColor: "bg-blue-50",
        borderColor: "border-blue-200",
        textColor: "text-blue-700",
        badgeColor: "bg-blue-100 text-blue-800",
      }
    case "b2c":
      return {
        color: "bg-green-500",
        bgColor: "bg-green-50",
        borderColor: "border-green-200",
        textColor: "text-green-700",
        badgeColor: "bg-green-100 text-green-800",
      }
    default:
      return {
        color: "bg-gray-500",
        bgColor: "bg-gray-50",
        borderColor: "border-gray-200",
        textColor: "text-gray-700",
        badgeColor: "bg-gray-100 text-gray-800",
      }
  }
}

export default function TimelineSection() {
  return (
    <section className="w-full py-16 lg:py-24 bg-gradient-to-br from-red-50 via-white to-white" data-section="timeline">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-100 to-white text-red-800 px-6 py-3 rounded-full text-sm font-semibold border border-red-200">
            <Calendar className="w-5 h-5" />
            <span>Pazarlama & Takvim Planı</span>
          </div>

          <div className="space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              <span className="text-red-600">Yol Haritası</span> ve{" "}
              <span className="text-red-600">Zaman Çizelgesi</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              TFF x Reflect Studio iş birliğinin başarılı bir şekilde hayata geçirilmesi için planlanan adımlar ve zaman
              çizelgesi
            </p>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">Genel Adımlar</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">B2B Odaklı</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">B2C Odaklı</span>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-red-200 via-orange-200 to-red-200"></div>

          {/* Timeline Items */}
          <div className="space-y-8">
            {timelineData.map((item, index) => {
              const config = getCategoryConfig(item.category)
              const isLast = index === timelineData.length - 1

              return (
                <div key={item.id} className="relative flex items-start gap-8">
                  {/* Timeline Dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div
                      className={`w-16 h-16 ${config.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg`}
                    >
                      {item.id}
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 pb-8">
                    <Card
                      className={`${config.borderColor} border-2 shadow-lg hover:shadow-xl transition-all duration-300 group`}
                    >
                      <CardContent className="p-6">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <div
                                className={`w-10 h-10 ${config.bgColor} rounded-lg flex items-center justify-center ${config.textColor}`}
                              >
                                {item.icon}
                              </div>
                              <h3 className="text-xl font-bold text-gray-900 group-hover:text-red-600 transition-colors duration-200">
                                {item.title}
                              </h3>
                            </div>
                            <p className="text-gray-600 leading-relaxed mb-3">{item.description}</p>
                            <Badge className={`${config.badgeColor} hover:${config.badgeColor}`}>{item.tag}</Badge>
                          </div>

                          <div className="flex-shrink-0">
                            <div className="bg-gradient-to-r from-red-50 to-white px-4 py-2 rounded-lg border border-red-200">
                              <div className="flex items-center gap-2 text-red-700">
                                <Calendar className="w-4 h-4" />
                                <span className="font-semibold text-sm">{item.date}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
