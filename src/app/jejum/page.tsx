"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Clock, ChevronLeft, ChevronDown, ChevronUp, Coffee, Bell, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function JejumPage() {
  const [jejumSelecionado, setJejumSelecionado] = useState<number | null>(null);
  const [desjejumAberto, setDesjejumAberto] = useState(false);
  const [horarioInicio, setHorarioInicio] = useState("");
  const [jejumAtivo, setJejumAtivo] = useState(false);
  const [duracaoJejum, setDuracaoJejum] = useState(0);
  const [tempoRestante, setTempoRestante] = useState("");
  const [notificacaoPermitida, setNotificacaoPermitida] = useState(false);

  const jejuns = [
    {
      duracao: 6,
      titulo: "Jejum de 6 horas",
      nivel: "Muito Iniciante",
      descricao: "Ideal para quem nunca fez jejum antes e quer começar gradualmente.",
      beneficios: [
        "Adaptação inicial ao jejum",
        "Melhora na digestão",
        "Redução leve de calorias",
        "Preparação para jejuns mais longos",
        "Controle inicial do apetite"
      ],
      exemplo: "Jantar às 20h, café da manhã às 2h da manhã (não recomendado) ou pular apenas um lanche."
    },
    {
      duracao: 8,
      titulo: "Jejum de 8 horas",
      nivel: "Iniciante",
      descricao: "Protocolo suave para iniciantes, similar ao período natural de sono.",
      beneficios: [
        "Facilita a adaptação ao jejum",
        "Melhora a qualidade do sono",
        "Redução moderada de calorias",
        "Digestão mais eficiente",
        "Controle de apetite"
      ],
      exemplo: "Jantar às 20h, café da manhã às 4h da manhã (ou pular lanche noturno)."
    },
    {
      duracao: 12,
      titulo: "Jejum de 12 horas",
      nivel: "Iniciante",
      descricao: "Protocolo equilibrado e sustentável para começar o jejum intermitente.",
      beneficios: [
        "Início da autofagia celular",
        "Melhora na sensibilidade à insulina",
        "Queima de gordura moderada",
        "Redução de inflamação",
        "Melhora na digestão",
        "Fácil de manter a longo prazo"
      ],
      exemplo: "Jantar às 20h, café da manhã às 8h."
    },
    {
      duracao: 16,
      titulo: "Jejum de 16 horas (16/8)",
      nivel: "Intermediário",
      descricao: "O protocolo mais popular e eficaz para perda de peso sustentável.",
      beneficios: [
        "Autofagia celular ativa",
        "Queima significativa de gordura",
        "Melhora na clareza mental",
        "Aumento do hormônio do crescimento",
        "Redução da resistência à insulina",
        "Perda de peso acelerada",
        "Melhora na composição corporal"
      ],
      exemplo: "Jantar às 20h, almoço ao meio-dia (pular café da manhã)."
    },
    {
      duracao: 18,
      titulo: "Jejum de 18 horas (18/6)",
      nivel: "Avançado",
      descricao: "Protocolo intenso para resultados mais rápidos e profundos.",
      beneficios: [
        "Autofagia celular intensa",
        "Queima máxima de gordura",
        "Regeneração celular profunda",
        "Melhora significativa na saúde metabólica",
        "Aumento da longevidade celular",
        "Clareza mental superior",
        "Resultados acelerados"
      ],
      exemplo: "Jantar às 19h, almoço às 13h."
    },
    {
      duracao: 24,
      titulo: "Jejum de 24 horas",
      nivel: "Muito Avançado",
      descricao: "Protocolo extremo para detox profundo e resultados intensos (1-2x por semana).",
      beneficios: [
        "Autofagia celular máxima",
        "Detoxificação profunda",
        "Regeneração celular completa",
        "Reset metabólico",
        "Aumento significativo do hormônio do crescimento",
        "Queima intensa de gordura",
        "Renovação do sistema imunológico",
        "Melhora na longevidade"
      ],
      exemplo: "Jantar às 20h de segunda, próxima refeição jantar às 20h de terça.",
      aviso: "⚠️ Não fazer mais de 2x por semana. Consulte um profissional de saúde antes."
    }
  ];

  const desjejum = [
    {
      nome: "Omelete de claras com abacate",
      receita: "Ingredientes: 3 claras de ovo, 1/2 abacate, tomate, sal. Modo de preparo: Bata as claras, cozinhe na frigideira antiaderente, sirva com abacate fatiado. Por que é importante: Rico em proteínas e gorduras boas, quebra o jejum suavemente sem pico de insulina."
    },
    {
      nome: "Iogurte grego com nozes",
      receita: "Ingredientes: 200g iogurte grego natural, 30g nozes, canela. Modo de preparo: Misture tudo. Por que é importante: Proteínas e gorduras saudáveis, fácil digestão, estabiliza glicemia."
    },
    {
      nome: "Tapioca com queijo branco",
      receita: "Ingredientes: 4 colheres de goma de tapioca, 50g queijo branco. Modo de preparo: Prepare a tapioca, adicione o queijo. Por que é importante: Carboidrato de baixo índice glicêmico, proteína magra."
    },
    {
      nome: "Vitamina de frutas com aveia",
      receita: "Ingredientes: 1 banana, 200ml leite, 2 colheres de aveia, canela. Modo de preparo: Bata tudo no liquidificador. Por que é importante: Energia gradual, fibras, fácil digestão."
    },
    {
      nome: "Pão integral com pasta de amendoim",
      receita: "Ingredientes: 2 fatias de pão integral, 2 colheres de pasta de amendoim natural. Modo de preparo: Torre o pão, espalhe a pasta. Por que é importante: Carboidrato complexo, proteína vegetal, gorduras boas."
    },
    {
      nome: "Crepioca com frango",
      receita: "Ingredientes: 1 ovo, 2 colheres de tapioca, 50g frango desfiado. Modo de preparo: Misture ovo e tapioca, cozinhe, adicione frango. Por que é importante: Proteína completa, carboidrato moderado."
    },
    {
      nome: "Smoothie verde proteico",
      receita: "Ingredientes: 1 folha de couve, 1 banana, 1 scoop whey protein, 200ml água. Modo de preparo: Bata tudo. Por que é importante: Proteína de rápida absorção, nutrientes, hidratação."
    },
    {
      nome: "Panqueca de banana com canela",
      receita: "Ingredientes: 1 banana, 2 ovos, canela. Modo de preparo: Amasse a banana, misture com ovos, cozinhe. Por que é importante: Natural, sem açúcar, proteína e energia."
    },
    {
      nome: "Ovos mexidos com tomate",
      receita: "Ingredientes: 2 ovos, 1 tomate, cebola, sal. Modo de preparo: Mexa os ovos com tomate picado. Por que é importante: Proteína completa, antioxidantes, saciedade."
    },
    {
      nome: "Mingau de aveia com frutas",
      receita: "Ingredientes: 3 colheres de aveia, 200ml leite, 1 banana, canela. Modo de preparo: Cozinhe a aveia no leite, adicione banana. Por que é importante: Fibras, energia gradual, saciedade prolongada."
    },
    {
      nome: "Wrap integral com atum",
      receita: "Ingredientes: 1 tortilha integral, 1 lata de atum, alface, tomate. Modo de preparo: Recheie e enrole. Por que é importante: Proteína magra, carboidrato complexo, ômega-3."
    },
    {
      nome: "Salada de frutas com chia",
      receita: "Ingredientes: Frutas variadas, 1 colher de chia, suco de laranja. Modo de preparo: Pique as frutas, adicione chia. Por que é importante: Fibras, vitaminas, hidratação, ômega-3."
    }
  ];

  useEffect(() => {
    if (jejumAtivo && horarioInicio && duracaoJejum > 0) {
      const intervalo = setInterval(() => {
        const agora = new Date();
        const inicio = new Date(horarioInicio);
        const fim = new Date(inicio.getTime() + duracaoJejum * 60 * 60 * 1000);
        const diferenca = fim.getTime() - agora.getTime();

        if (diferenca <= 0) {
          setTempoRestante("Jejum concluído! 🎉");
          setJejumAtivo(false);
          if (notificacaoPermitida && "Notification" in window) {
            new Notification("Jejum Concluído! 🎉", {
              body: `Seu jejum de ${duracaoJejum} horas terminou. Hora de fazer o desjejum!`,
              icon: "/icon.svg"
            });
          }
          clearInterval(intervalo);
        } else {
          const horas = Math.floor(diferenca / (1000 * 60 * 60));
          const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
          setTempoRestante(`${horas}h ${minutos}min restantes`);
        }
      }, 1000);

      return () => clearInterval(intervalo);
    }
  }, [jejumAtivo, horarioInicio, duracaoJejum, notificacaoPermitida]);

  const iniciarJejum = (duracao: number) => {
    if (!horarioInicio) {
      alert("Por favor, selecione o horário de início do jejum");
      return;
    }

    setDuracaoJejum(duracao);
    setJejumAtivo(true);

    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          setNotificacaoPermitida(true);
        }
      });
    } else if ("Notification" in window && Notification.permission === "granted") {
      setNotificacaoPermitida(true);
    }
  };

  const cancelarJejum = () => {
    setJejumAtivo(false);
    setTempoRestante("");
    setHorarioInicio("");
    setDuracaoJejum(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="mb-4">
              <ChevronLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Jejum Intermitente ⏰
          </h1>
          <p className="text-lg text-gray-600">
            Escolha seu protocolo e registre seu jejum para ser notificado
          </p>
        </div>

        {/* Timer de Jejum Ativo */}
        {jejumAtivo && (
          <Card className="mb-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Clock className="w-6 h-6" />
                Jejum em Andamento
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <p className="text-4xl font-bold mb-2">{tempoRestante}</p>
                <p className="text-lg opacity-90">Jejum de {duracaoJejum} horas</p>
                <p className="text-sm opacity-75">Iniciado às {new Date(horarioInicio).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
              <Button
                onClick={cancelarJejum}
                variant="outline"
                className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30"
              >
                Cancelar Jejum
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Configuração de Horário */}
        {!jejumAtivo && (
          <Card className="mb-8 bg-gradient-to-r from-blue-50 to-cyan-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-600" />
                Registrar Horário do Jejum
              </CardTitle>
              <CardDescription>
                Defina quando você iniciou ou vai iniciar o jejum para receber notificação
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="horario">Horário de Início do Jejum</Label>
                <Input
                  id="horario"
                  type="datetime-local"
                  value={horarioInicio}
                  onChange={(e) => setHorarioInicio(e.target.value)}
                  className="text-lg"
                />
                <p className="text-sm text-gray-600">
                  Você será notificado quando o jejum terminar
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Protocolos de Jejum */}
        <div className="space-y-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Protocolos de Jejum</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jejuns.map((jejum, index) => (
              <Card
                key={index}
                className={`hover:shadow-xl transition-all ${
                  jejum.duracao === 6 ? "bg-green-50" :
                  jejum.duracao === 8 ? "bg-blue-50" :
                  jejum.duracao === 12 ? "bg-purple-50" :
                  jejum.duracao === 16 ? "bg-orange-50" :
                  jejum.duracao === 18 ? "bg-red-50" :
                  "bg-pink-50"
                }`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-xl">{jejum.titulo}</CardTitle>
                    <Badge variant={jejum.duracao <= 12 ? "secondary" : "destructive"}>
                      {jejum.nivel}
                    </Badge>
                  </div>
                  <CardDescription className="text-gray-700">
                    {jejum.descricao}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      Benefícios:
                    </h4>
                    <ul className="text-sm space-y-1">
                      {jejum.beneficios.map((beneficio, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-green-600 mt-0.5">•</span>
                          <span>{beneficio}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white/50 p-3 rounded-lg">
                    <p className="text-xs font-semibold mb-1">Exemplo:</p>
                    <p className="text-xs text-gray-700">{jejum.exemplo}</p>
                  </div>
                  {jejum.aviso && (
                    <div className="bg-red-100 p-3 rounded-lg">
                      <p className="text-xs text-red-800">{jejum.aviso}</p>
                    </div>
                  )}
                  {!jejumAtivo && (
                    <Button
                      onClick={() => iniciarJejum(jejum.duracao)}
                      className="w-full"
                      disabled={!horarioInicio}
                    >
                      <Clock className="w-4 h-4 mr-2" />
                      Iniciar Jejum de {jejum.duracao}h
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Desjejum */}
        <Card>
          <CardHeader>
            <Button
              onClick={() => setDesjejumAberto(!desjejumAberto)}
              variant="ghost"
              className="w-full justify-between p-0 h-auto hover:bg-transparent"
            >
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Coffee className="w-6 h-6 text-amber-600" />
                Desjejum - O que comer após o jejum? (12 opções)
                {!desjejumAberto ? (
                  <ChevronDown className="w-5 h-5 ml-auto" />
                ) : (
                  <ChevronUp className="w-5 h-5 ml-auto" />
                )}
              </CardTitle>
            </Button>
            <CardDescription>
              Quebre o jejum com alimentos que não causam pico de insulina
            </CardDescription>
          </CardHeader>
          {desjejumAberto && (
            <CardContent>
              <div className="bg-amber-50 p-4 rounded-lg mb-6">
                <h4 className="font-semibold text-amber-900 mb-2">
                  Por que o desjejum é importante?
                </h4>
                <p className="text-sm text-amber-800">
                  Após o jejum, seu corpo está em estado de sensibilidade à insulina. Escolher alimentos adequados
                  garante que você mantenha os benefícios do jejum, evite picos de glicemia e continue queimando
                  gordura. Priorize proteínas, gorduras boas e carboidratos de baixo índice glicêmico.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {desjejum.map((item, index) => (
                  <Card key={index} className="bg-amber-50 hover:bg-amber-100 transition-colors">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Badge variant="secondary">{index + 1}</Badge>
                        {item.nome}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-700 whitespace-pre-line">{item.receita}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}
