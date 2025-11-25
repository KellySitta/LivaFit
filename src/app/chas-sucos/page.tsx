"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, Droplets, ChevronLeft, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";

export default function ChasSucosPage() {
  const [chasSelecionado, setChasSelecionado] = useState<number | null>(null);
  const [sucosSelecionado, setSucosSelecionado] = useState<number | null>(null);

  const chas = [
    {
      nome: "Chá verde",
      receita: "Ingredientes: 1 colher de chá verde, 200ml água quente. Modo de preparo: Aqueça a água até 80°C (não ferver), adicione o chá verde, deixe em infusão por 3 minutos, coe e beba. Benefícios: Acelera o metabolismo, rico em antioxidantes, auxilia na queima de gordura."
    },
    {
      nome: "Chá de hibisco",
      receita: "Ingredientes: 2 colheres de hibisco seco, 500ml água. Modo de preparo: Ferva a água, adicione o hibisco, deixe em infusão por 10 minutos, coe e beba gelado ou quente. Benefícios: Diurético natural, reduz inchaço, auxilia na perda de peso."
    },
    {
      nome: "Chá de gengibre",
      receita: "Ingredientes: 3cm de gengibre fresco, 300ml água, limão. Modo de preparo: Ferva a água com o gengibre ralado por 5 minutos, coe, adicione limão. Benefícios: Termogênico, acelera metabolismo, anti-inflamatório."
    },
    {
      nome: "Chá branco",
      receita: "Ingredientes: 1 colher de chá branco, 200ml água a 70°C. Modo de preparo: Aqueça a água, adicione o chá, deixe em infusão por 5 minutos, coe. Benefícios: Antioxidante poderoso, acelera metabolismo, combate envelhecimento."
    },
    {
      nome: "Chá de canela",
      receita: "Ingredientes: 2 paus de canela, 500ml água. Modo de preparo: Ferva a água com a canela por 10 minutos, coe e beba. Benefícios: Controla açúcar no sangue, acelera metabolismo, reduz compulsão por doces."
    },
    {
      nome: "Chá de cavalinha",
      receita: "Ingredientes: 2 colheres de cavalinha seca, 500ml água. Modo de preparo: Ferva a água, adicione a cavalinha, deixe em infusão por 10 minutos, coe. Benefícios: Diurético potente, elimina líquidos, reduz celulite."
    },
    {
      nome: "Chá de carqueja",
      receita: "Ingredientes: 2 colheres de carqueja, 500ml água. Modo de preparo: Ferva a água, adicione a carqueja, deixe em infusão por 10 minutos, coe. Benefícios: Desintoxica o fígado, digestivo, auxilia emagrecimento."
    },
    {
      nome: "Chá de dente-de-leão",
      receita: "Ingredientes: 2 colheres de dente-de-leão, 500ml água. Modo de preparo: Ferva a água, adicione a erva, deixe em infusão por 10 minutos, coe. Benefícios: Diurético, desintoxicante, melhora digestão."
    },
    {
      nome: "Chá de hortelã",
      receita: "Ingredientes: 10 folhas de hortelã fresca, 300ml água. Modo de preparo: Ferva a água, adicione as folhas, deixe em infusão por 5 minutos, coe. Benefícios: Digestivo, reduz inchaço, refrescante."
    },
    {
      nome: "Chá de erva-doce",
      receita: "Ingredientes: 1 colher de sementes de erva-doce, 200ml água. Modo de preparo: Ferva a água, adicione as sementes, deixe em infusão por 10 minutos, coe. Benefícios: Reduz inchaço, digestivo, calmante."
    },
    {
      nome: "Chá de camomila",
      receita: "Ingredientes: 1 colher de camomila, 200ml água. Modo de preparo: Ferva a água, adicione a camomila, deixe em infusão por 5 minutos, coe. Benefícios: Relaxante, melhora sono, reduz ansiedade alimentar."
    },
    {
      nome: "Chá de boldo",
      receita: "Ingredientes: 2 folhas de boldo, 200ml água. Modo de preparo: Ferva a água, adicione as folhas, deixe em infusão por 5 minutos, coe. Benefícios: Digestivo, desintoxica fígado, reduz gases."
    },
    {
      nome: "Chá de mate",
      receita: "Ingredientes: 2 colheres de erva-mate, 300ml água quente. Modo de preparo: Aqueça a água a 70°C, adicione a erva, deixe em infusão por 5 minutos, coe. Benefícios: Energético natural, acelera metabolismo, suprime apetite."
    },
    {
      nome: "Chá de melissa",
      receita: "Ingredientes: 1 colher de melissa, 200ml água. Modo de preparo: Ferva a água, adicione a melissa, deixe em infusão por 10 minutos, coe. Benefícios: Calmante, reduz ansiedade, melhora digestão."
    },
    {
      nome: "Chá de sálvia",
      receita: "Ingredientes: 5 folhas de sálvia, 200ml água. Modo de preparo: Ferva a água, adicione as folhas, deixe em infusão por 5 minutos, coe. Benefícios: Anti-inflamatório, digestivo, acelera metabolismo."
    },
    {
      nome: "Chá de alecrim",
      receita: "Ingredientes: 1 ramo de alecrim fresco, 200ml água. Modo de preparo: Ferva a água, adicione o alecrim, deixe em infusão por 5 minutos, coe. Benefícios: Estimulante, melhora circulação, digestivo."
    },
    {
      nome: "Chá de capim-limão",
      receita: "Ingredientes: 3 folhas de capim-limão, 300ml água. Modo de preparo: Ferva a água, adicione as folhas, deixe em infusão por 10 minutos, coe. Benefícios: Digestivo, calmante, diurético suave."
    },
    {
      nome: "Chá de folha de amora",
      receita: "Ingredientes: 2 colheres de folha de amora, 500ml água. Modo de preparo: Ferva a água, adicione as folhas, deixe em infusão por 10 minutos, coe. Benefícios: Regulador hormonal, controla glicemia, auxilia emagrecimento."
    },
    {
      nome: "Chá de sene",
      receita: "Ingredientes: 1 colher de sene, 200ml água. Modo de preparo: Ferva a água, adicione o sene, deixe em infusão por 10 minutos, coe. Benefícios: Laxante natural, desintoxicante (usar com moderação)."
    },
    {
      nome: "Chá de alcachofra",
      receita: "Ingredientes: 2 colheres de folhas de alcachofra, 500ml água. Modo de preparo: Ferva a água, adicione as folhas, deixe em infusão por 15 minutos, coe. Benefícios: Detox hepático, diurético, reduz colesterol."
    }
  ];

  const sucos = [
    {
      nome: "Suco verde detox",
      receita: "Ingredientes: 2 folhas de couve, 1/2 limão, 1cm gengibre, 1 maçã verde, 200ml água. Modo de preparo: Bata todos os ingredientes no liquidificador, coe se preferir, beba imediatamente. Benefícios: Desintoxicante, acelera metabolismo, rico em vitaminas."
    },
    {
      nome: "Suco de melancia com hortelã",
      receita: "Ingredientes: 2 fatias de melancia, 5 folhas de hortelã, suco de 1/2 limão. Modo de preparo: Bata tudo no liquidificador, sirva gelado. Benefícios: Hidratante, diurético, refrescante, baixa caloria."
    },
    {
      nome: "Suco de abacaxi com gengibre",
      receita: "Ingredientes: 2 rodelas de abacaxi, 2cm gengibre, 200ml água. Modo de preparo: Bata tudo no liquidificador, beba sem coar. Benefícios: Anti-inflamatório, digestivo, acelera metabolismo."
    },
    {
      nome: "Suco de laranja com cenoura",
      receita: "Ingredientes: 2 laranjas, 1 cenoura média, 100ml água. Modo de preparo: Bata tudo no liquidificador, coe se preferir. Benefícios: Rico em vitamina C, antioxidante, fortalece imunidade."
    },
    {
      nome: "Suco de beterraba com limão",
      receita: "Ingredientes: 1 beterraba pequena, suco de 1 limão, 200ml água. Modo de preparo: Bata tudo no liquidificador, coe. Benefícios: Energético, desintoxicante, melhora circulação."
    },
    {
      nome: "Suco de maracujá com couve",
      receita: "Ingredientes: Polpa de 2 maracujás, 2 folhas de couve, 300ml água, adoçante. Modo de preparo: Bata tudo no liquidificador, coe. Benefícios: Calmante, rico em fibras, auxilia emagrecimento."
    },
    {
      nome: "Suco de limão com pepino",
      receita: "Ingredientes: 1 limão, 1/2 pepino, 5 folhas de hortelã, 300ml água. Modo de preparo: Bata tudo no liquidificador, sirva gelado. Benefícios: Detox, diurético, refrescante, baixa caloria."
    },
    {
      nome: "Suco de melão com hortelã",
      receita: "Ingredientes: 2 fatias de melão, 5 folhas de hortelã, suco de 1/2 limão. Modo de preparo: Bata tudo no liquidificador, sirva gelado. Benefícios: Diurético, hidratante, digestivo."
    },
    {
      nome: "Suco de morango com limão",
      receita: "Ingredientes: 10 morangos, suco de 1 limão, 200ml água, adoçante. Modo de preparo: Bata tudo no liquidificador, sirva gelado. Benefícios: Antioxidante, rico em vitamina C, baixa caloria."
    },
    {
      nome: "Suco de uva integral",
      receita: "Ingredientes: 1 xícara de uvas roxas, 200ml água. Modo de preparo: Bata as uvas com água, coe. Benefícios: Antioxidante, protege coração, energético natural."
    },
    {
      nome: "Suco de acerola natural",
      receita: "Ingredientes: 1 xícara de acerola, 300ml água, adoçante. Modo de preparo: Bata tudo no liquidificador, coe. Benefícios: Rico em vitamina C, fortalece imunidade, antioxidante."
    },
    {
      nome: "Suco de goiaba com limão",
      receita: "Ingredientes: 2 goiabas, suco de 1 limão, 300ml água. Modo de preparo: Bata tudo no liquidificador, coe. Benefícios: Rico em fibras, vitamina C, auxilia digestão."
    },
    {
      nome: "Suco de manga com gengibre",
      receita: "Ingredientes: 1 manga, 1cm gengibre, 200ml água. Modo de preparo: Bata tudo no liquidificador. Benefícios: Energético, digestivo, rico em vitaminas."
    },
    {
      nome: "Suco de caju natural",
      receita: "Ingredientes: 5 cajus, 300ml água, adoçante. Modo de preparo: Bata tudo no liquidificador, coe. Benefícios: Rico em vitamina C, antioxidante, fortalece imunidade."
    },
    {
      nome: "Suco de maçã com canela",
      receita: "Ingredientes: 2 maçãs, 1 pau de canela, 200ml água. Modo de preparo: Bata as maçãs com água, adicione a canela em pau, deixe na geladeira por 2 horas. Benefícios: Controla glicemia, digestivo, antioxidante."
    },
    {
      nome: "Suco de pera com hortelã",
      receita: "Ingredientes: 2 peras, 5 folhas de hortelã, 200ml água. Modo de preparo: Bata tudo no liquidificador. Benefícios: Digestivo, rico em fibras, refrescante."
    },
    {
      nome: "Suco de kiwi com limão",
      receita: "Ingredientes: 2 kiwis, suco de 1 limão, 200ml água, adoçante. Modo de preparo: Bata tudo no liquidificador, coe se preferir. Benefícios: Rico em vitamina C, digestivo, antioxidante."
    },
    {
      nome: "Suco de mamão com laranja",
      receita: "Ingredientes: 1 fatia de mamão, suco de 2 laranjas, 100ml água. Modo de preparo: Bata tudo no liquidificador. Benefícios: Digestivo, laxante natural, rico em vitaminas."
    },
    {
      nome: "Suco de tangerina natural",
      receita: "Ingredientes: 4 tangerinas, 100ml água. Modo de preparo: Esprema as tangerinas, misture com água. Benefícios: Rico em vitamina C, antioxidante, hidratante."
    },
    {
      nome: "Suco detox de frutas vermelhas",
      receita: "Ingredientes: 1/2 xícara de morangos, 1/2 xícara de framboesas, 1/2 xícara de amoras, 200ml água, 1 colher de chia. Modo de preparo: Bata tudo no liquidificador, deixe descansar 10 minutos para a chia hidratar. Benefícios: Antioxidante poderoso, acelera metabolismo, rico em fibras."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="mb-4">
              <ChevronLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Chás e Sucos Emagrecedores 🍵
          </h1>
          <p className="text-lg text-gray-600">
            Clique nos títulos para ver todas as opções e receitas detalhadas
          </p>
        </div>

        <div className="space-y-6">
          {/* Chás */}
          <Card>
            <CardHeader>
              <Button
                onClick={() => setChasSelecionado(chasSelecionado === null ? 0 : null)}
                variant="ghost"
                className="w-full justify-between p-0 h-auto hover:bg-transparent"
              >
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Leaf className="w-6 h-6 text-green-600" />
                  Chás Emagrecedores e Detox (20 opções)
                  {chasSelecionado === null ? (
                    <ChevronDown className="w-5 h-5 ml-auto" />
                  ) : (
                    <ChevronUp className="w-5 h-5 ml-auto" />
                  )}
                </CardTitle>
              </Button>
              <CardDescription>Acelere seu metabolismo naturalmente</CardDescription>
            </CardHeader>
            {chasSelecionado !== null && (
              <CardContent>
                <div className="grid grid-cols-1 gap-4">
                  {chas.map((item, index) => (
                    <Card key={index} className="bg-green-50 hover:bg-green-100 transition-colors">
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

          {/* Sucos */}
          <Card>
            <CardHeader>
              <Button
                onClick={() => setSucosSelecionado(sucosSelecionado === null ? 0 : null)}
                variant="ghost"
                className="w-full justify-between p-0 h-auto hover:bg-transparent"
              >
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Droplets className="w-6 h-6 text-orange-600" />
                  Sucos Emagrecedores e Detox (20 opções)
                  {sucosSelecionado === null ? (
                    <ChevronDown className="w-5 h-5 ml-auto" />
                  ) : (
                    <ChevronUp className="w-5 h-5 ml-auto" />
                  )}
                </CardTitle>
              </Button>
              <CardDescription>Vitaminas e nutrientes essenciais</CardDescription>
            </CardHeader>
            {sucosSelecionado !== null && (
              <CardContent>
                <div className="grid grid-cols-1 gap-4">
                  {sucos.map((item, index) => (
                    <Card key={index} className="bg-orange-50 hover:bg-orange-100 transition-colors">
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
    </div>
  );
}
