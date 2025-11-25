"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import Image from "next/image";
import { 
  User, 
  Calendar, 
  Weight, 
  Target, 
  Clock, 
  Droplets, 
  Coffee, 
  UtensilsCrossed, 
  Apple, 
  Moon,
  Leaf,
  Dumbbell,
  ChevronRight,
  Star,
  TrendingDown,
  Heart,
  Plus,
  Minus,
  ChevronDown,
  Camera,
  Upload,
  Check,
  Lock,
  Sparkles
} from "lucide-react";

interface UserData {
  nome: string;
  dataNascimento: string;
  pesoAtual: number;
  pesoDesejado: number;
  tempoDesejado: number;
  fotoPerfil?: string;
}

export default function Home() {
  // Estados inicializados explicitamente como false
  const [showQuiz, setShowQuiz] = useState(false);
  const [showPlans, setShowPlans] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [hasSubscription, setHasSubscription] = useState(false);
  const [aguaBebida, setAguaBebida] = useState(0);
  const [exerciciosExpanded, setExerciciosExpanded] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [userData, setUserData] = useState<UserData>({
    nome: "",
    dataNascimento: "",
    pesoAtual: 0,
    pesoDesejado: 0,
    tempoDesejado: 0,
    fotoPerfil: undefined,
  });

  const testimonials = [
    {
      name: "Maria Silva",
      age: 32,
      weight: "15kg",
      time: "4 meses",
      text: "Nunca imaginei que conseguiria! Perdi 15kg seguindo o plano e me sinto incrível. Minha autoestima voltou!",
      rating: 5
    },
    {
      name: "João Santos",
      age: 45,
      weight: "22kg",
      time: "6 meses",
      text: "Depois de anos tentando, finalmente encontrei um método que funciona. Perdi 22kg e ganhei saúde!",
      rating: 5
    },
    {
      name: "Ana Paula",
      age: 28,
      weight: "12kg",
      time: "3 meses",
      text: "O cardápio brasileiro me ajudou muito! Emagreci comendo comida de verdade, sem passar fome.",
      rating: 5
    },
    {
      name: "Carlos Eduardo",
      age: 38,
      weight: "18kg",
      time: "5 meses",
      text: "Os exercícios em casa foram perfeitos para minha rotina. Perdi peso e ganhei músculos!",
      rating: 5
    },
    {
      name: "Juliana Costa",
      age: 35,
      weight: "10kg",
      time: "2 meses",
      text: "O jejum intermitente mudou minha vida! Emagreci rápido e com saúde. Recomendo demais!",
      rating: 5
    },
    {
      name: "Roberto Lima",
      age: 42,
      weight: "25kg",
      time: "7 meses",
      text: "Estava com problemas de saúde por causa do peso. Hoje estou 25kg mais leve e sem remédios!",
      rating: 5
    }
  ];

  const planos = [
    {
      nome: "Mensal",
      preco: "37,90",
      periodo: "mês",
      economia: null,
      destaque: false,
      beneficios: [
        "Planos de Jejum Intermitente",
        "Chás e Sucos detox e emagrecedores",
        "Cardápios personalizados",
        "Variedades de treinos"
      ]
    },
    {
      nome: "Semestral",
      preco: "27,90",
      periodo: "mês",
      economia: "Economize R$ 60",
      destaque: true,
      beneficios: [
        "Planos de Jejum Intermitente",
        "Chás e Sucos detox e emagrecedores",
        "Cardápios personalizados",
        "Variedades de treinos",
        "Bônus: Guia de suplementos",
        "Prioridade no suporte"
      ]
    },
    {
      nome: "Anual",
      preco: "17,90",
      periodo: "mês",
      economia: "Economize R$ 240",
      destaque: false,
      beneficios: [
        "Planos de Jejum Intermitente",
        "Chás e Sucos detox e emagrecedores",
        "Cardápios personalizados",
        "Variedades de treinos",
        "Bônus: Consultoria nutricional",
        "Acesso vitalício a atualizações"
      ]
    }
  ];

  // Handler do botão com proteções extras
  const handleStartQuiz = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Botão clicado - iniciando quiz");
    setShowQuiz(true);
  };

  const handleSubmitQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Formulário enviado - mostrando planos");
    setShowQuiz(false);
    setShowPlans(true);
  };

  const handleSelectPlan = (planName: string) => {
    console.log(`Plano selecionado: ${planName}`);
    // Aqui você integraria com sistema de pagamento real (Stripe, Mercado Pago, etc)
    // Por enquanto, simulamos a assinatura bem-sucedida
    alert(`🎉 Processando pagamento do plano ${planName}...\n\nEm produção, aqui você redirecionaria para o gateway de pagamento.\n\nApós confirmação do pagamento, o usuário teria acesso completo ao app!`);
    
    // Simula pagamento bem-sucedido e desbloqueia o app
    setHasSubscription(true);
    setShowPlans(false);
    setShowDashboard(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserData({ ...userData, fotoPerfil: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    fileInputRef.current?.click();
  };

  const calcularAgua = (peso: number) => {
    return ((peso * 35) / 1000).toFixed(1);
  };

  const calcularPesoPerder = () => {
    return (userData.pesoAtual - userData.pesoDesejado).toFixed(1);
  };

  const calcularIdade = (dataNascimento: string) => {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
      idade--;
    }
    return idade;
  };

  const adicionarAgua = (quantidade: number) => {
    const metaDiaria = parseFloat(calcularAgua(userData.pesoAtual));
    const novoTotal = aguaBebida + quantidade;
    if (novoTotal <= metaDiaria) {
      setAguaBebida(novoTotal);
    } else {
      setAguaBebida(metaDiaria);
    }
  };

  const removerAgua = (quantidade: number) => {
    const novoTotal = aguaBebida - quantidade;
    if (novoTotal >= 0) {
      setAguaBebida(novoTotal);
    } else {
      setAguaBebida(0);
    }
  };

  const calcularProgresso = () => {
    const metaDiaria = parseFloat(calcularAgua(userData.pesoAtual));
    return (aguaBebida / metaDiaria) * 100;
  };

  const treinosIniciante = [
    "Caminhada - 20 minutos",
    "Polichinelos - 3x10 repetições",
    "Agachamento - 3x12 repetições",
    "Flexão de joelhos - 3x8 repetições",
    "Prancha - 3x20 segundos",
    "Elevação de pernas - 3x10 repetições",
    "Alongamento - 10 minutos"
  ];

  const treinosIntermediario = [
    "Corrida leve - 25 minutos",
    "Burpees - 3x12 repetições",
    "Agachamento com salto - 3x15 repetições",
    "Flexão tradicional - 3x12 repetições",
    "Prancha lateral - 3x30 segundos cada lado",
    "Mountain climbers - 3x20 repetições",
    "Abdominais - 3x20 repetições",
    "Polichinelos - 3x30 repetições"
  ];

  const treinosAvancado = [
    "HIIT - 30 minutos",
    "Burpees - 4x20 repetições",
    "Agachamento pistol - 3x10 cada perna",
    "Flexão diamante - 4x15 repetições",
    "Prancha com elevação - 4x45 segundos",
    "Jump squats - 4x20 repetições",
    "Abdominais bicicleta - 4x30 repetições",
    "Escalador - 4x30 repetições",
    "Prancha com toque no ombro - 4x20 repetições"
  ];

  // TELA DE PLANOS - Aparece após o quiz
  if (showPlans) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Logo VitaFit */}
          <div className="flex justify-center mb-8">
            <img src="/vitafit-logo.svg" alt="VitaFit" className="h-16 w-auto" />
          </div>

          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2 inline" />
              Último Passo Para Sua Transformação
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Escolha Seu Plano, {userData.nome}! 💎
            </h1>
            <p className="text-lg text-gray-600 mb-2">
              Seu plano personalizado está pronto para começar
            </p>
            <p className="text-sm text-gray-500">
              Desbloqueie acesso completo aos cardápios, treinos e todo o conteúdo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {planos.map((plano, index) => (
              <Card 
                key={index} 
                className={`relative hover:shadow-2xl transition-all duration-300 ${
                  plano.destaque 
                    ? 'border-2 border-emerald-500 shadow-xl scale-105' 
                    : 'hover:scale-105'
                }`}
              >
                {plano.destaque && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-1">
                      ⭐ Mais Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                    {plano.nome}
                  </CardTitle>
                  {plano.economia && (
                    <Badge variant="outline" className="mb-3 text-emerald-600 border-emerald-600">
                      {plano.economia}
                    </Badge>
                  )}
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">R$ {plano.preco}</span>
                    <span className="text-gray-600">/{plano.periodo}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plano.beneficios.map((beneficio, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{beneficio}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    onClick={() => handleSelectPlan(plano.nome)}
                    className={`w-full ${
                      plano.destaque
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700'
                        : 'bg-gray-900 hover:bg-gray-800'
                    } text-white`}
                  >
                    Assinar Agora
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-500 mb-4">
              🔒 Pagamento 100% seguro • Cancele quando quiser
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Renderização condicional - DASHBOARD (só acessível com assinatura)
  if (showDashboard && hasSubscription) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Logo VitaFit no Dashboard */}
          <div className="flex justify-center mb-6">
            <img src="/vitafit-logo.svg" alt="VitaFit" className="h-14 w-auto" />
          </div>

          <div className="text-center mb-8">
            {/* Foto de Perfil */}
            <div className="flex justify-center mb-4">
              <div className="relative">
                <div className="w-32 h-32 rounded-full overflow-hidden bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-xl border-4 border-white">
                  {userData.fotoPerfil ? (
                    <img 
                      src={userData.fotoPerfil} 
                      alt="Foto de perfil" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-16 h-16 text-white" />
                  )}
                </div>
                <button
                  onClick={handleUploadClick}
                  className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all border-2 border-emerald-500 hover:bg-emerald-50"
                  title="Alterar foto de perfil"
                >
                  <Camera className="w-5 h-5 text-emerald-600" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Olá, {userData.nome}! 🎉
            </h1>
            <p className="text-lg text-gray-600">Seu plano personalizado está pronto!</p>
            <Badge className="mt-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-1">
              ✅ Assinatura Ativa
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-8 max-w-xl mx-auto">
            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
              <CardHeader className="pb-1 pt-3">
                <CardTitle className="text-xs font-medium flex items-center gap-1">
                  👤 Idade
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-3">
                <p className="text-2xl font-bold">{calcularIdade(userData.dataNascimento)} anos</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
              <CardHeader className="pb-1 pt-3">
                <CardTitle className="text-xs font-medium flex items-center gap-1">
                  ⚖️ Peso Atual
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-3">
                <p className="text-2xl font-bold">{userData.pesoAtual} kg</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-pink-500 to-pink-600 text-white">
              <CardHeader className="pb-1 pt-3">
                <CardTitle className="text-xs font-medium flex items-center gap-1">
                  🎯 Meta
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-3">
                <p className="text-2xl font-bold">{userData.pesoDesejado} kg</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
              <CardHeader className="pb-1 pt-3">
                <CardTitle className="text-xs font-medium flex items-center gap-1">
                  📉 A Perder
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-3">
                <p className="text-2xl font-bold">{calcularPesoPerder()} kg</p>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-8 bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Droplets className="w-6 h-6" />
                Hidratação Diária
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-lg font-semibold">
                    Meta: {calcularAgua(userData.pesoAtual)} litros
                  </p>
                  <p className="text-lg font-semibold">
                    {aguaBebida.toFixed(1)}L / {calcularAgua(userData.pesoAtual)}L
                  </p>
                </div>
                <Progress value={calcularProgresso()} className="h-3 bg-white/30" />
                <p className="text-sm opacity-90 mt-2">
                  {calcularProgresso() >= 100 
                    ? "🎉 Parabéns! Meta diária atingida!" 
                    : `Faltam ${(parseFloat(calcularAgua(userData.pesoAtual)) - aguaBebida).toFixed(1)}L para sua meta`}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => adicionarAgua(0.25)}
                  className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  size="sm"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  250ml
                </Button>
                <Button
                  onClick={() => adicionarAgua(0.5)}
                  className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  size="sm"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  500ml
                </Button>
                <Button
                  onClick={() => adicionarAgua(1)}
                  className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  size="sm"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  1L
                </Button>
                <Button
                  onClick={() => removerAgua(0.25)}
                  variant="outline"
                  className="bg-white/10 hover:bg-white/20 text-white border-white/30"
                  size="sm"
                >
                  <Minus className="w-4 h-4 mr-1" />
                  250ml
                </Button>
                <Button
                  onClick={() => setAguaBebida(0)}
                  variant="outline"
                  className="bg-white/10 hover:bg-white/20 text-white border-white/30"
                  size="sm"
                >
                  Resetar
                </Button>
              </div>

              <p className="text-sm opacity-90">
                💧 Beba água regularmente para acelerar o metabolismo e eliminar toxinas
              </p>
            </CardContent>
          </Card>

          <Link href="/progresso">
            <Card className="mb-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-2xl transition-all cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Camera className="w-6 h-6" />
                  Progresso Semanal
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm opacity-90 mb-4">
                  📊 Registre suas medidas, peso e fotos semanalmente para acompanhar sua evolução
                </p>
                <Button className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30">
                  Acessar Meu Progresso
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Link href="/cardapios">
              <Card className="hover:shadow-xl transition-all cursor-pointer h-full bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <UtensilsCrossed className="w-6 h-6 text-amber-600" />
                    Cardápios
                  </CardTitle>
                  <CardDescription>
                    Mais de 85 opções de refeições completas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600">
                    Ver Cardápios
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link href="/chas-sucos">
              <Card className="hover:shadow-xl transition-all cursor-pointer h-full bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Leaf className="w-6 h-6 text-green-600" />
                    Chás e Sucos
                  </CardTitle>
                  <CardDescription>
                    40 receitas emagrecedoras e detox
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600">
                    Ver Receitas
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link href="/jejum">
              <Card className="hover:shadow-xl transition-all cursor-pointer h-full bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Clock className="w-6 h-6 text-purple-600" />
                    Jejum
                  </CardTitle>
                  <CardDescription>
                    Protocolos de jejum intermitente
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                    Ver Protocolos
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Card className="hover:shadow-xl transition-all h-full bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
              <CardHeader>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setExerciciosExpanded(!exerciciosExpanded);
                  }}
                  className="w-full text-left"
                >
                  <CardTitle className="leading-none font-semibold flex items-center gap-2 text-2xl">
                    <Dumbbell className="w-6 h-6 text-blue-600" />
                    Exercícios
                    <ChevronDown className={`w-5 h-5 ml-auto transition-transform ${exerciciosExpanded ? 'rotate-180' : ''}`} />
                  </CardTitle>
                </button>
                <CardDescription>
                  Treinos em casa para todos os níveis
                </CardDescription>
              </CardHeader>
              <CardContent>
                {exerciciosExpanded ? (
                  <div className="space-y-3">
                    <Link href="/exercicios/iniciante">
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
                        Iniciante
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                    <Link href="/exercicios/medio">
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
                        Médio
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                    <Link href="/exercicios/avancado">
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
                        Avançado
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
                    Ver Treinos
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 text-center">
            <Button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowDashboard(false);
                setShowQuiz(false);
                setShowPlans(false);
                setHasSubscription(false);
              }}
              variant="outline"
              size="lg"
            >
              Voltar ao Início
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Se usuário tentar acessar dashboard sem assinatura, mostra tela bloqueada
  if (showDashboard && !hasSubscription) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full shadow-2xl border-2 border-gray-200">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <img src="/vitafit-logo.svg" alt="VitaFit" className="h-12 w-auto mb-4" />
            </div>
            <div className="flex justify-center mb-4">
              <div className="bg-gray-100 rounded-full p-6">
                <Lock className="w-16 h-16 text-gray-400" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
              Conteúdo Bloqueado 🔒
            </CardTitle>
            <CardDescription className="text-base">
              Você precisa de uma assinatura ativa para acessar todo o conteúdo do app
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <p className="text-sm text-gray-600 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Cardápios personalizados
              </p>
              <p className="text-sm text-gray-600 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Planos de jejum intermitente
              </p>
              <p className="text-sm text-gray-600 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Chás e sucos detox
              </p>
              <p className="text-sm text-gray-600 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Treinos personalizados
              </p>
            </div>
            <Button 
              onClick={() => {
                setShowDashboard(false);
                setShowPlans(true);
              }}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white"
              size="lg"
            >
              Ver Planos de Assinatura
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
            <Button 
              onClick={() => {
                setShowDashboard(false);
                setShowQuiz(false);
                setShowPlans(false);
              }}
              variant="outline"
              className="w-full"
            >
              Voltar ao Início
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Só mostra quiz se showQuiz for explicitamente true
  if (showQuiz) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-2xl">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-6">
              <img src="/vitafit-logo.svg" alt="VitaFit" className="h-14 w-auto" />
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Vamos Começar Sua Transformação! 🎯
            </CardTitle>
            <CardDescription className="text-base">
              Preencha seus dados para criar seu plano personalizado
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmitQuiz} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="nome" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Nome Completo
                </Label>
                <Input
                  id="nome"
                  type="text"
                  placeholder="Digite seu nome"
                  required
                  value={userData.nome}
                  onChange={(e) => setUserData({ ...userData, nome: e.target.value })}
                  className="text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dataNascimento" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Data de Nascimento
                </Label>
                <Input
                  id="dataNascimento"
                  type="date"
                  required
                  value={userData.dataNascimento}
                  onChange={(e) => setUserData({ ...userData, dataNascimento: e.target.value })}
                  className="text-lg"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pesoAtual" className="flex items-center gap-2">
                    <Weight className="w-4 h-4" />
                    Peso Atual (kg)
                  </Label>
                  <Input
                    id="pesoAtual"
                    type="number"
                    placeholder="Ex: 85"
                    required
                    min="30"
                    max="300"
                    value={userData.pesoAtual || ""}
                    onChange={(e) => setUserData({ ...userData, pesoAtual: Number(e.target.value) })}
                    className="text-lg"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pesoDesejado" className="flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Peso Desejado (kg)
                  </Label>
                  <Input
                    id="pesoDesejado"
                    type="number"
                    placeholder="Ex: 70"
                    required
                    min="30"
                    max="300"
                    value={userData.pesoDesejado || ""}
                    onChange={(e) => setUserData({ ...userData, pesoDesejado: Number(e.target.value) })}
                    className="text-lg"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tempoDesejado" className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Em quanto tempo? (meses)
                </Label>
                <Input
                  id="tempoDesejado"
                  type="number"
                  placeholder="Ex: 3"
                  required
                  min="1"
                  max="24"
                  value={userData.tempoDesejado || ""}
                  onChange={(e) => setUserData({ ...userData, tempoDesejado: Number(e.target.value) })}
                  className="text-lg"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-base py-6"
              >
                Ver Planos de Assinatura
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Landing Page - SEMPRE renderizada quando nenhum dos estados acima for true
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-8 md:py-16">
        {/* Logo VitaFit no topo */}
        <div className="flex justify-center mb-8">
          <img src="/vitafit-logo.svg" alt="VitaFit" className="h-16 md:h-20 w-auto" />
        </div>

        <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 text-sm">
            ✨ Método 100% Natural e Comprovado
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight px-2">
            Transforme Seu Corpo em{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              90 Dias
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-6 md:mb-8 px-4">
            Perca peso de forma saudável com cardápios brasileiros, jejum intermitente e exercícios em casa
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center mb-6 md:mb-8 px-4">
            <div className="flex items-center gap-2 text-gray-700">
              <Heart className="w-5 h-5 text-red-500 flex-shrink-0" />
              <span className="font-semibold text-sm sm:text-base">Sem passar fome</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <TrendingDown className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className="font-semibold text-sm sm:text-base">Resultados reais</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Dumbbell className="w-5 h-5 text-blue-500 flex-shrink-0" />
              <span className="font-semibold text-sm sm:text-base">Treinos em casa</span>
            </div>
          </div>
          <Button 
            onClick={handleStartQuiz}
            size="lg"
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-base sm:text-lg md:text-xl px-8 sm:px-10 md:px-12 py-6 sm:py-7 md:py-8 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
          >
            Começar Minha Transformação Agora
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6 ml-2" />
          </Button>
        </div>

        {/* Pricing Section */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4 px-4">
            Escolha Seu Plano 💎
          </h2>
          <p className="text-center text-gray-600 mb-8 md:mb-12 px-4">
            Invista na sua saúde e transformação com os melhores preços
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {planos.map((plano, index) => (
              <Card 
                key={index} 
                className={`relative hover:shadow-2xl transition-all duration-300 ${
                  plano.destaque 
                    ? 'border-2 border-emerald-500 shadow-xl scale-105' 
                    : 'hover:scale-105'
                }`}
              >
                {plano.destaque && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-1">
                      ⭐ Mais Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                    {plano.nome}
                  </CardTitle>
                  {plano.economia && (
                    <Badge variant="outline" className="mb-3 text-emerald-600 border-emerald-600">
                      {plano.economia}
                    </Badge>
                  )}
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">R$ {plano.preco}</span>
                    <span className="text-gray-600">/{plano.periodo}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plano.beneficios.map((beneficio, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{beneficio}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    onClick={handleStartQuiz}
                    className={`w-full ${
                      plano.destaque
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700'
                        : 'bg-gray-900 hover:bg-gray-800'
                    } text-white`}
                  >
                    Começar Agora
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8 md:mb-12 px-4">
            Histórias de Sucesso Reais 🌟
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow duration-300 bg-white">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <CardTitle className="text-base sm:text-lg">{testimonial.name}</CardTitle>
                      <CardDescription className="text-sm">{testimonial.age} anos</CardDescription>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs">
                      -{testimonial.weight}
                    </Badge>
                    <Badge variant="outline" className="text-xs">{testimonial.time}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 italic text-sm">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="max-w-5xl mx-auto mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8 md:mb-12 px-4">
            O Que Você Vai Receber 🎁
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Coffee className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600 flex-shrink-0" />
                  Cardápios Completos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-sm sm:text-base">
                  Mais de 100 opções de refeições brasileiras para café da manhã, almoço, lanche e jantar
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 flex-shrink-0" />
                  Chás e Sucos Detox
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-sm sm:text-base">
                  40 receitas de bebidas emagrecedoras e desintoxicantes para acelerar resultados
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 flex-shrink-0" />
                  Jejum Intermitente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-sm sm:text-base">
                  Protocolos de jejum de 6h a 24h com guia completo de desjejum saudável
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Dumbbell className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 flex-shrink-0" />
                  Treinos em Casa
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-sm sm:text-base">
                  Exercícios para iniciante, intermediário e avançado - sem precisar de academia
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Final */}
        <div className="text-center bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl md:rounded-3xl p-8 md:p-12 text-white shadow-2xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
            Pronto Para Mudar Sua Vida?
          </h2>
          <p className="text-lg sm:text-xl mb-6 md:mb-8 opacity-90">
            Junte-se a milhares de pessoas que já transformaram seus corpos
          </p>
          <Button 
            onClick={handleStartQuiz}
            size="lg"
            className="bg-white text-emerald-600 hover:bg-gray-100 text-base sm:text-lg md:text-xl px-8 sm:px-10 md:px-12 py-6 sm:py-7 md:py-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
          >
            Começar Agora - É Grátis!
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
