"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowLeft, Clock, Flame, Target, Zap } from "lucide-react";

export default function ExerciciosAvancado() {
  const exercicios = [
    {
      nome: "HIIT (Treino Intervalado)",
      duracao: "30 minutos",
      calorias: "300-450 kcal",
      descricao: "Treino de alta intensidade com intervalos",
      instrucoes: [
        "Alterne 30 segundos de exercício intenso com 30 segundos de descanso",
        "Inclua sprints, burpees, mountain climbers",
        "Mantenha intensidade máxima nos intervalos ativos",
        "Complete 20-30 ciclos"
      ],
      boneco: "⚡"
    },
    {
      nome: "Burpees Avançado",
      duracao: "4 séries de 20 repetições",
      calorias: "120-180 kcal",
      descricao: "Versão explosiva com flexão completa",
      instrucoes: [
        "Execute burpee completo com flexão no chão",
        "Salto explosivo no final com mãos acima da cabeça",
        "Aterrissagem controlada",
        "Ritmo acelerado sem pausas"
      ],
      boneco: "💥"
    },
    {
      nome: "Agachamento Pistol",
      duracao: "3 séries de 10 cada perna",
      calorias: "100-150 kcal",
      descricao: "Agachamento unilateral de alta dificuldade",
      instrucoes: [
        "Fique em uma perna só, outra estendida à frente",
        "Desça controladamente até quase sentar",
        "Suba usando apenas a força da perna de apoio",
        "Use apoio se necessário no início"
      ],
      boneco: "🦵"
    },
    {
      nome: "Flexão Diamante",
      duracao: "4 séries de 15 repetições",
      calorias: "90-130 kcal",
      descricao: "Foco intenso em tríceps e peito interno",
      instrucoes: [
        "Mãos juntas formando diamante com dedos",
        "Corpo em linha reta",
        "Desça até o peito tocar as mãos",
        "Empurre explosivamente para cima"
      ],
      boneco: "💎"
    },
    {
      nome: "Prancha com Elevação",
      duracao: "4 séries de 45 segundos",
      calorias: "70-100 kcal",
      descricao: "Prancha dinâmica com movimento",
      instrucoes: [
        "Posição de prancha nos antebraços",
        "Eleve alternadamente cada braço estendido à frente",
        "Mantenha quadril estável",
        "Core sempre contraído"
      ],
      boneco: "🏋️‍♂️"
    },
    {
      nome: "Jump Squats",
      duracao: "4 séries de 20 repetições",
      calorias: "120-170 kcal",
      descricao: "Agachamento explosivo com salto máximo",
      instrucoes: [
        "Agachamento profundo",
        "Salto explosivo o mais alto possível",
        "Aterrissagem suave e controlada",
        "Transição rápida para próximo salto"
      ],
      boneco: "🚀"
    },
    {
      nome: "Abdominais Bicicleta",
      duracao: "4 séries de 30 repetições",
      calorias: "80-120 kcal",
      descricao: "Trabalha oblíquos e abdômen completo",
      instrucoes: [
        "Deite com mãos atrás da cabeça",
        "Traga joelho direito ao cotovelo esquerdo",
        "Alterne os lados em movimento de pedalar",
        "Mantenha ritmo acelerado"
      ],
      boneco: "🚴"
    },
    {
      nome: "Escalador (Mountain Climber)",
      duracao: "4 séries de 30 repetições",
      calorias: "100-140 kcal",
      descricao: "Cardio intenso com foco em core",
      instrucoes: [
        "Posição de prancha alta",
        "Traga joelhos alternadamente ao peito rapidamente",
        "Mantenha quadril baixo",
        "Velocidade máxima mantendo forma"
      ],
      boneco: "🧗‍♂️"
    },
    {
      nome: "Prancha com Toque no Ombro",
      duracao: "4 séries de 20 repetições",
      calorias: "70-100 kcal",
      descricao: "Desafio de estabilidade e força",
      instrucoes: [
        "Prancha alta com braços estendidos",
        "Toque ombro oposto com uma mão",
        "Alterne os lados sem girar o quadril",
        "Mantenha corpo estável"
      ],
      boneco: "🤚"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-pink-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Dashboard
            </Button>
          </Link>
          
          <div className="text-center mb-8">
            <Badge className="mb-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2">
              Nível Avançado
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Exercícios Avançados 💪
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Desafie seus limites com treinos de alta intensidade para resultados máximos!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Clock className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Duração Total</p>
                    <p className="text-xl font-bold text-gray-900">75-90 min</p>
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
                    <p className="text-xl font-bold text-gray-900">1050-1540 kcal</p>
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
                    <p className="text-xl font-bold text-gray-900">5-6x semana</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card className="mb-6 bg-gradient-to-r from-red-500 to-pink-500 text-white">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Zap className="w-8 h-8" />
              <div>
                <p className="text-lg font-bold">⚠️ Atenção: Nível Avançado</p>
                <p className="text-sm opacity-90">Certifique-se de ter boa forma física antes de iniciar este treino</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exercicios.map((exercicio, index) => (
            <Card key={index} className="hover:shadow-xl transition-all bg-white border-2 border-red-100">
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
                  <Badge className="bg-red-500 text-white">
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
                        <span className="font-bold text-red-600 min-w-[20px]">{idx + 1}.</span>
                        <span>{instrucao}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8 bg-gradient-to-r from-red-500 to-pink-500 text-white">
          <CardHeader>
            <CardTitle className="text-2xl">💡 Dicas Importantes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p>✅ Aquecimento de 10 minutos é OBRIGATÓRIO neste nível</p>
            <p>✅ Descanse apenas 30-45 segundos entre séries</p>
            <p>✅ Priorize a forma correta mesmo em alta intensidade</p>
            <p>✅ Nutrição adequada é essencial para recuperação</p>
            <p>✅ Durma 7-8 horas por noite para recuperação muscular</p>
            <p>✅ Se sentir tontura ou dor aguda, pare imediatamente</p>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <Link href="/">
            <Button size="lg" className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700">
              Voltar ao Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
