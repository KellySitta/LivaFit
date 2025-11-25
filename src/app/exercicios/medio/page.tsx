"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowLeft, Clock, Flame, Target } from "lucide-react";

export default function ExerciciosMedio() {
  const exercicios = [
    {
      nome: "Corrida Leve",
      duracao: "25 minutos",
      calorias: "200-300 kcal",
      descricao: "Corrida em ritmo moderado para resistência cardiovascular",
      instrucoes: [
        "Aqueça com 5 minutos de caminhada",
        "Mantenha um ritmo confortável onde consegue conversar",
        "Postura ereta com braços relaxados",
        "Finalize com 5 minutos de caminhada leve"
      ],
      boneco: "🏃‍♂️"
    },
    {
      nome: "Burpees",
      duracao: "3 séries de 12 repetições",
      calorias: "80-120 kcal",
      descricao: "Exercício completo que trabalha corpo inteiro",
      instrucoes: [
        "Comece em pé, depois agache e apoie as mãos no chão",
        "Jogue as pernas para trás em posição de prancha",
        "Faça uma flexão (opcional)",
        "Pule trazendo os pés de volta e salte para cima"
      ],
      boneco: "🤸‍♂️"
    },
    {
      nome: "Agachamento com Salto",
      duracao: "3 séries de 15 repetições",
      calorias: "90-130 kcal",
      descricao: "Versão explosiva do agachamento tradicional",
      instrucoes: [
        "Faça um agachamento normal",
        "Ao subir, impulsione-se com força para saltar",
        "Aterrisse suavemente com joelhos flexionados",
        "Volte imediatamente para o próximo agachamento"
      ],
      boneco: "🦘"
    },
    {
      nome: "Flexão Tradicional",
      duracao: "3 séries de 12 repetições",
      calorias: "70-100 kcal",
      descricao: "Fortalece peito, ombros e tríceps",
      instrucoes: [
        "Posição de prancha com mãos na largura dos ombros",
        "Corpo em linha reta da cabeça aos pés",
        "Desça até o peito quase tocar o chão",
        "Empurre com força para subir"
      ],
      boneco: "💪"
    },
    {
      nome: "Prancha Lateral",
      duracao: "3 séries de 30 segundos cada lado",
      calorias: "50-70 kcal",
      descricao: "Trabalha oblíquos e estabilidade do core",
      instrucoes: [
        "Deite de lado apoiando no antebraço",
        "Levante o quadril formando linha reta",
        "Mantenha o corpo alinhado",
        "Troque de lado após o tempo"
      ],
      boneco: "🏋️"
    },
    {
      nome: "Mountain Climbers",
      duracao: "3 séries de 20 repetições",
      calorias: "80-110 kcal",
      descricao: "Cardio intenso que trabalha core e pernas",
      instrucoes: [
        "Posição de prancha alta",
        "Traga um joelho em direção ao peito",
        "Alterne as pernas rapidamente",
        "Mantenha o core contraído"
      ],
      boneco: "🧗"
    },
    {
      nome: "Abdominais",
      duracao: "3 séries de 20 repetições",
      calorias: "60-80 kcal",
      descricao: "Fortalece a musculatura abdominal",
      instrucoes: [
        "Deite de costas com joelhos flexionados",
        "Mãos atrás da cabeça sem puxar o pescoço",
        "Levante o tronco contraindo o abdômen",
        "Desça controladamente"
      ],
      boneco: "🤸"
    },
    {
      nome: "Polichinelos",
      duracao: "3 séries de 30 repetições",
      calorias: "70-100 kcal",
      descricao: "Aquecimento e cardio de alta intensidade",
      instrucoes: [
        "Pule abrindo pernas e braços simultaneamente",
        "Mantenha ritmo acelerado",
        "Aterrisse suavemente",
        "Respire de forma controlada"
      ],
      boneco: "🤾"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Dashboard
            </Button>
          </Link>
          
          <div className="text-center mb-8">
            <Badge className="mb-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-4 py-2">
              Nível Médio
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Exercícios Intermediários 🔥
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Aumente a intensidade e acelere seus resultados com treinos mais desafiadores!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Clock className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Duração Total</p>
                    <p className="text-xl font-bold text-gray-900">60-75 min</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-red-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Flame className="w-8 h-8 text-orange-600" />
                  <div>
                    <p className="text-sm text-gray-600">Calorias</p>
                    <p className="text-xl font-bold text-gray-900">700-1010 kcal</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Target className="w-8 h-8 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-600">Frequência</p>
                    <p className="text-xl font-bold text-gray-900">4-5x semana</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exercicios.map((exercicio, index) => (
            <Card key={index} className="hover:shadow-xl transition-all bg-white">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2 flex items-center gap-2">
                      <span className="text-4xl">{exercicio.boneco}</span>
                      {exercicio.nome}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {exercicio.descricao}
                    </CardDescription>
                  </div>
                  <Badge className="bg-orange-500 text-white">
                    {index + 1}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span className="font-semibold">{exercicio.duracao}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-orange-600" />
                    <span className="font-semibold">{exercicio.calorias}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Como fazer:</h4>
                  <ol className="space-y-2">
                    {exercicio.instrucoes.map((instrucao, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="font-bold text-orange-600 min-w-[20px]">{idx + 1}.</span>
                        <span>{instrucao}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8 bg-gradient-to-r from-orange-500 to-amber-500 text-white">
          <CardHeader>
            <CardTitle className="text-2xl">💡 Dicas Importantes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p>✅ Mantenha a forma correta mesmo com a intensidade maior</p>
            <p>✅ Descanse 45-60 segundos entre as séries</p>
            <p>✅ Hidrate-se antes, durante e depois do treino</p>
            <p>✅ Combine com alimentação adequada para melhores resultados</p>
            <p>✅ Ouça seu corpo e ajuste a intensidade se necessário</p>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <Link href="/">
            <Button size="lg" className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700">
              Voltar ao Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
