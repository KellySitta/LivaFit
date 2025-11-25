"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowLeft, Clock, Flame, Target } from "lucide-react";

export default function ExerciciosIniciante() {
  const exercicios = [
    {
      nome: "Caminhada",
      duracao: "20 minutos",
      calorias: "100-150 kcal",
      descricao: "Caminhe em ritmo moderado, mantendo a postura ereta",
      instrucoes: [
        "Mantenha os ombros relaxados e costas retas",
        "Balance os braços naturalmente",
        "Respire profundamente pelo nariz",
        "Mantenha um ritmo constante"
      ],
      boneco: "🚶‍♂️"
    },
    {
      nome: "Polichinelos",
      duracao: "3 séries de 10 repetições",
      calorias: "50-70 kcal",
      descricao: "Exercício cardiovascular que trabalha corpo todo",
      instrucoes: [
        "Fique em pé com pés juntos e braços ao lado do corpo",
        "Pule abrindo as pernas e levantando os braços acima da cabeça",
        "Retorne à posição inicial pulando",
        "Mantenha o ritmo constante"
      ],
      boneco: "🤸‍♂️"
    },
    {
      nome: "Agachamento",
      duracao: "3 séries de 12 repetições",
      calorias: "60-80 kcal",
      descricao: "Fortalece pernas e glúteos",
      instrucoes: [
        "Fique em pé com pés na largura dos ombros",
        "Desça como se fosse sentar em uma cadeira",
        "Mantenha os joelhos alinhados com os pés",
        "Suba empurrando pelos calcanhares"
      ],
      boneco: "🧘‍♂️"
    },
    {
      nome: "Flexão de Joelhos",
      duracao: "3 séries de 8 repetições",
      calorias: "40-60 kcal",
      descricao: "Versão adaptada da flexão tradicional",
      instrucoes: [
        "Apoie mãos e joelhos no chão",
        "Mantenha as mãos na largura dos ombros",
        "Desça o peito em direção ao chão",
        "Suba empurrando com os braços"
      ],
      boneco: "💪"
    },
    {
      nome: "Prancha",
      duracao: "3 séries de 20 segundos",
      calorias: "30-50 kcal",
      descricao: "Fortalece o core e abdômen",
      instrucoes: [
        "Apoie antebraços e pontas dos pés no chão",
        "Mantenha o corpo em linha reta",
        "Contraia o abdômen",
        "Não deixe o quadril cair"
      ],
      boneco: "🏋️"
    },
    {
      nome: "Elevação de Pernas",
      duracao: "3 séries de 10 repetições",
      calorias: "40-60 kcal",
      descricao: "Trabalha abdômen inferior",
      instrucoes: [
        "Deite de costas com mãos ao lado do corpo",
        "Levante as pernas juntas até 90 graus",
        "Desça lentamente sem tocar o chão",
        "Mantenha a lombar apoiada"
      ],
      boneco: "🤸"
    },
    {
      nome: "Alongamento",
      duracao: "10 minutos",
      calorias: "20-30 kcal",
      descricao: "Relaxa músculos e previne lesões",
      instrucoes: [
        "Alongue cada grupo muscular por 30 segundos",
        "Não force além do confortável",
        "Respire profundamente durante o alongamento",
        "Foque em pernas, costas e braços"
      ],
      boneco: "🧘"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Dashboard
            </Button>
          </Link>
          
          <div className="text-center mb-8">
            <Badge className="mb-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2">
              Nível Iniciante
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Exercícios para Iniciantes 🌱
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comece sua jornada fitness com exercícios simples e eficazes. Perfeito para quem está começando!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Clock className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Duração Total</p>
                    <p className="text-xl font-bold text-gray-900">45-60 min</p>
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
                    <p className="text-xl font-bold text-gray-900">340-510 kcal</p>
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
                    <p className="text-xl font-bold text-gray-900">3-4x semana</p>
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
                  <Badge className="bg-green-500 text-white">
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
                        <span className="font-bold text-green-600 min-w-[20px]">{idx + 1}.</span>
                        <span>{instrucao}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8 bg-gradient-to-r from-green-500 to-emerald-500 text-white">
          <CardHeader>
            <CardTitle className="text-2xl">💡 Dicas Importantes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p>✅ Comece devagar e aumente a intensidade gradualmente</p>
            <p>✅ Mantenha-se hidratado durante os exercícios</p>
            <p>✅ Descanse 1-2 minutos entre as séries</p>
            <p>✅ Se sentir dor, pare e consulte um profissional</p>
            <p>✅ A consistência é mais importante que a intensidade no início</p>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <Link href="/">
            <Button size="lg" className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
              Voltar ao Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
