"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Coffee, UtensilsCrossed, Apple, Moon, ChevronLeft, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";

export default function CardapiosPage() {
  const [cafeManhaSelecionado, setCafeManhaSelecionado] = useState<number | null>(null);
  const [almocoSelecionado, setAlmocoSelecionado] = useState<number | null>(null);
  const [cafeTardeSelecionado, setCafeTardeSelecionado] = useState<number | null>(null);
  const [jantarSelecionado, setJantarSelecionado] = useState<number | null>(null);

  const cafeDaManha = [
    {
      nome: "Omelete com legumes e queijo branco",
      receita: "Ingredientes: 2 ovos, 1 tomate picado, 1/2 cebola, espinafre, 50g queijo branco. Modo de preparo: Bata os ovos, adicione os legumes picados, despeje na frigideira antiaderente e cozinhe em fogo baixo. Adicione o queijo branco por cima antes de dobrar."
    },
    {
      nome: "Tapioca com frango desfiado",
      receita: "Ingredientes: 4 colheres de goma de tapioca, 100g frango desfiado temperado, tomate, alface. Modo de preparo: Hidrate a goma, espalhe na frigideira quente, adicione o frango desfiado já cozido e temperado, dobre e sirva com salada."
    },
    {
      nome: "Pão integral com pasta de amendoim",
      receita: "Ingredientes: 2 fatias de pão integral, 2 colheres de pasta de amendoim natural, 1 banana fatiada. Modo de preparo: Torre o pão, espalhe a pasta de amendoim e adicione rodelas de banana por cima."
    },
    {
      nome: "Iogurte natural com granola e frutas",
      receita: "Ingredientes: 200ml iogurte natural, 3 colheres de granola sem açúcar, frutas variadas (morango, banana, kiwi). Modo de preparo: Coloque o iogurte em uma tigela, adicione a granola e as frutas picadas. Misture e sirva."
    },
    {
      nome: "Mingau de aveia com banana",
      receita: "Ingredientes: 3 colheres de aveia em flocos, 200ml leite desnatado, 1 banana, canela. Modo de preparo: Cozinhe a aveia no leite até engrossar, adicione a banana amassada e canela a gosto."
    },
    {
      nome: "Crepioca com queijo cottage",
      receita: "Ingredientes: 1 ovo, 2 colheres de goma de tapioca, 3 colheres de queijo cottage, tomate. Modo de preparo: Misture o ovo com a tapioca, despeje na frigideira, adicione o queijo cottage e tomate picado, dobre e sirva."
    },
    {
      nome: "Vitamina de frutas com aveia",
      receita: "Ingredientes: 1 banana, 1/2 mamão, 200ml leite desnatado, 2 colheres de aveia, mel. Modo de preparo: Bata todos os ingredientes no liquidificador até ficar homogêneo."
    },
    {
      nome: "Panqueca de banana com aveia",
      receita: "Ingredientes: 1 banana madura, 2 ovos, 3 colheres de aveia, canela. Modo de preparo: Amasse a banana, misture com ovos e aveia, despeje pequenas porções na frigideira e cozinhe dos dois lados."
    },
    {
      nome: "Cuscuz com ovo mexido",
      receita: "Ingredientes: 100g farinha de milho para cuscuz, 2 ovos, sal, cheiro verde. Modo de preparo: Prepare o cuscuz tradicional, mexa os ovos em frigideira antiaderente com cheiro verde e sirva junto."
    },
    {
      nome: "Pão de queijo fit com café",
      receita: "Ingredientes: 1 ovo, 2 colheres de polvilho, 1 colher de queijo ralado, orégano. Modo de preparo: Misture tudo, faça bolinhas, asse em forno pré-aquecido a 180°C por 20 minutos."
    },
    {
      nome: "Smoothie de frutas vermelhas",
      receita: "Ingredientes: 1 xícara de frutas vermelhas congeladas, 200ml leite de amêndoas, 1 colher de chia. Modo de preparo: Bata tudo no liquidificador até ficar cremoso."
    },
    {
      nome: "Torrada integral com abacate",
      receita: "Ingredientes: 2 fatias de pão integral, 1/2 abacate, limão, sal, pimenta. Modo de preparo: Torre o pão, amasse o abacate com limão, sal e pimenta, espalhe sobre as torradas."
    },
    {
      nome: "Wrap integral com peito de peru",
      receita: "Ingredientes: 1 tortilha integral, 3 fatias de peito de peru, alface, tomate, cream cheese light. Modo de preparo: Espalhe o cream cheese na tortilha, adicione peru, alface e tomate, enrole e sirva."
    },
    {
      nome: "Salada de frutas com chia",
      receita: "Ingredientes: Frutas variadas (mamão, melão, morango, uva), 1 colher de chia, suco de laranja. Modo de preparo: Pique as frutas, adicione a chia e regue com suco de laranja natural."
    },
    {
      nome: "Bolo de banana fit com café",
      receita: "Ingredientes: 3 bananas maduras, 2 ovos, 2 xícaras de aveia, canela, fermento. Modo de preparo: Bata tudo no liquidificador, despeje em forma untada, asse a 180°C por 35 minutos."
    }
  ];

  const almoco = [
    {
      nome: "Arroz integral, feijão, frango grelhado e salada",
      receita: "Ingredientes: 3 colheres de arroz integral cozido, 1 concha de feijão, 150g peito de frango, alface, tomate, cenoura. Modo de preparo: Cozinhe o arroz integral, prepare o feijão temperado, grelhe o frango com temperos naturais e monte o prato com salada fresca."
    },
    {
      nome: "Macarrão integral com molho de tomate e carne moída",
      receita: "Ingredientes: 100g macarrão integral, 100g carne moída magra, molho de tomate caseiro, cebola, alho. Modo de preparo: Cozinhe o macarrão, refogue a carne com cebola e alho, adicione o molho de tomate e misture com o macarrão."
    },
    {
      nome: "Peixe assado com batata doce e brócolis",
      receita: "Ingredientes: 150g filé de peixe, 1 batata doce média, 1 xícara de brócolis, limão, ervas. Modo de preparo: Tempere o peixe com limão e ervas, asse junto com a batata doce cortada em rodelas, cozinhe o brócolis no vapor."
    },
    {
      nome: "Feijoada light com couve refogada",
      receita: "Ingredientes: Feijão preto, carne magra (patinho), linguiça de frango, couve, alho. Modo de preparo: Cozinhe o feijão com as carnes magras, tempere com alho e cebola, sirva com couve refogada."
    },
    {
      nome: "Strogonoff de frango com arroz integral",
      receita: "Ingredientes: 200g peito de frango, 1 cebola, champignon, molho de tomate, creme de leite light, arroz integral. Modo de preparo: Refogue o frango em cubos, adicione cebola, champignon, molho de tomate e creme de leite light, sirva com arroz."
    },
    {
      nome: "Escondidinho de carne com purê de abóbora",
      receita: "Ingredientes: 200g carne moída, 300g abóbora, queijo light, cebola, alho. Modo de preparo: Refogue a carne, cozinhe e amasse a abóbora, monte em camadas em refratário, cubra com queijo e gratine."
    },
    {
      nome: "Frango xadrez com arroz e legumes",
      receita: "Ingredientes: 150g frango em cubos, pimentão, cebola, cenoura, shoyu light, arroz integral. Modo de preparo: Refogue o frango com os legumes, tempere com shoyu, sirva com arroz integral."
    },
    {
      nome: "Picadinho de carne com mandioca cozida",
      receita: "Ingredientes: 150g carne magra em cubos, cebola, tomate, pimentão, mandioca. Modo de preparo: Refogue a carne com os temperos, cozinhe a mandioca separadamente e sirva junto."
    },
    {
      nome: "Lasanha de berinjela com carne moída",
      receita: "Ingredientes: 2 berinjelas grandes, 200g carne moída, molho de tomate, queijo light. Modo de preparo: Corte a berinjela em fatias, grelhe, monte camadas com carne e molho, cubra com queijo e gratine."
    },
    {
      nome: "Moqueca de peixe com arroz",
      receita: "Ingredientes: 200g peixe, leite de coco light, tomate, cebola, pimentão, coentro, arroz. Modo de preparo: Refogue os temperos, adicione o peixe e leite de coco, cozinhe até apurar, sirva com arroz."
    },
    {
      nome: "Frango ao molho pardo com polenta",
      receita: "Ingredientes: 150g frango, sangue de frango (opcional), vinagre, cebola, alho, fubá para polenta. Modo de preparo: Prepare o molho pardo tradicional com o frango, faça a polenta cremosa e sirva junto."
    },
    {
      nome: "Carne de panela com legumes",
      receita: "Ingredientes: 150g carne magra, cenoura, batata, chuchu, cebola, tomate. Modo de preparo: Cozinhe a carne na panela de pressão com temperos, adicione os legumes e cozinhe até ficarem macios."
    },
    {
      nome: "Bobó de camarão light",
      receita: "Ingredientes: 200g camarão, mandioca, leite de coco light, azeite de dendê (pouco), coentro. Modo de preparo: Cozinhe a mandioca e amasse, refogue o camarão, misture com o purê e leite de coco."
    },
    {
      nome: "Risoto de frango com legumes",
      receita: "Ingredientes: 100g arroz arbóreo, 100g frango desfiado, legumes variados, caldo de legumes. Modo de preparo: Refogue o arroz, adicione o caldo aos poucos, misture o frango e legumes."
    },
    {
      nome: "Tilápia grelhada com quinoa",
      receita: "Ingredientes: 150g filé de tilápia, 3 colheres de quinoa, limão, ervas, legumes. Modo de preparo: Grelhe o peixe temperado, cozinhe a quinoa, sirva com legumes no vapor."
    },
    {
      nome: "Almôndegas ao sugo com abobrinha",
      receita: "Ingredientes: 200g carne moída, ovo, aveia, molho de tomate, abobrinha. Modo de preparo: Faça as almôndegas, cozinhe no molho de tomate, sirva com abobrinha refogada."
    },
    {
      nome: "Frango assado com batata doce",
      receita: "Ingredientes: 150g frango, 1 batata doce, ervas, alho, limão. Modo de preparo: Tempere o frango e batata, asse tudo junto no forno a 200°C por 40 minutos."
    },
    {
      nome: "Carne moída com abóbora",
      receita: "Ingredientes: 150g carne moída, 200g abóbora, cebola, tomate. Modo de preparo: Refogue a carne, adicione a abóbora em cubos, cozinhe até ficar macia."
    },
    {
      nome: "Peixe na brasa com salada",
      receita: "Ingredientes: 150g peixe, limão, sal, salada verde variada. Modo de preparo: Tempere o peixe e asse na grelha, sirva com salada fresca."
    },
    {
      nome: "Frango desfiado com legumes",
      receita: "Ingredientes: 150g frango, cenoura, vagem, brócolis, shoyu light. Modo de preparo: Cozinhe e desfie o frango, refogue com os legumes e tempere com shoyu."
    },
    {
      nome: "Bife acebolado com arroz integral",
      receita: "Ingredientes: 150g bife magro, 2 cebolas, arroz integral, salada. Modo de preparo: Grelhe o bife, refogue a cebola em rodelas, sirva com arroz e salada."
    },
    {
      nome: "Panqueca de carne com molho",
      receita: "Ingredientes: Massa de panqueca (farinha, ovo, leite), carne moída, molho de tomate. Modo de preparo: Faça as panquecas, recheie com carne refogada, cubra com molho e gratine."
    },
    {
      nome: "Frango com quiabo",
      receita: "Ingredientes: 150g frango, 200g quiabo, cebola, tomate, alho. Modo de preparo: Refogue o frango, adicione o quiabo cortado, tempere e cozinhe até apurar."
    },
    {
      nome: "Carne de sol com macaxeira",
      receita: "Ingredientes: 100g carne de sol dessalgada, 200g macaxeira, manteiga light, cebola. Modo de preparo: Cozinhe a carne e desfie, cozinhe a macaxeira, refogue tudo junto."
    },
    {
      nome: "Peixe ensopado com pirão",
      receita: "Ingredientes: 150g peixe, tomate, cebola, pimentão, farinha de mandioca. Modo de preparo: Faça o ensopado de peixe, use o caldo para fazer o pirão com a farinha."
    },
    {
      nome: "Frango caipira com angu",
      receita: "Ingredientes: 150g frango, cebola, tomate, fubá para angu. Modo de preparo: Refogue o frango com temperos caseiros, prepare o angu cremoso e sirva junto."
    },
    {
      nome: "Costela assada com mandioca",
      receita: "Ingredientes: 150g costela magra, mandioca, temperos. Modo de preparo: Tempere a costela, asse no forno, cozinhe a mandioca e sirva junto."
    },
    {
      nome: "Pernil assado com farofa light",
      receita: "Ingredientes: 150g pernil magro, farinha de mandioca, cenoura, vagem. Modo de preparo: Asse o pernil temperado, faça farofa com pouco óleo e legumes."
    },
    {
      nome: "Galinhada com legumes",
      receita: "Ingredientes: 150g frango, arroz, cenoura, vagem, milho, ervilha. Modo de preparo: Cozinhe o frango, refogue o arroz com os legumes e o frango desfiado."
    },
    {
      nome: "Baião de dois com carne seca",
      receita: "Ingredientes: Arroz, feijão verde, 50g carne seca dessalgada, queijo coalho light. Modo de preparo: Cozinhe arroz e feijão juntos, adicione a carne seca desfiada e queijo."
    }
  ];

  const cafeDaTarde = [
    {
      nome: "Frutas picadas com castanhas",
      receita: "Ingredientes: Frutas variadas (maçã, pera, uva), mix de castanhas (amêndoas, nozes, castanha do Pará). Modo de preparo: Pique as frutas, adicione as castanhas e misture."
    },
    {
      nome: "Iogurte natural com mel",
      receita: "Ingredientes: 200ml iogurte natural, 1 colher de mel. Modo de preparo: Misture o mel ao iogurte e sirva gelado."
    },
    {
      nome: "Biscoito integral com chá",
      receita: "Ingredientes: 3-4 biscoitos integrais sem açúcar, chá verde ou de ervas. Modo de preparo: Prepare o chá e sirva com os biscoitos."
    },
    {
      nome: "Bolo fit de cenoura",
      receita: "Ingredientes: 2 cenouras, 3 ovos, 2 xícaras de aveia, adoçante, fermento. Modo de preparo: Bata tudo no liquidificador, asse a 180°C por 35 minutos."
    },
    {
      nome: "Pipoca caseira sem óleo",
      receita: "Ingredientes: 3 colheres de milho para pipoca, sal. Modo de preparo: Estoure o milho em panela com tampa ou pipoqueira sem óleo, tempere com sal."
    },
    {
      nome: "Queijo branco com torradas",
      receita: "Ingredientes: 50g queijo branco, 2 torradas integrais, tomate cereja. Modo de preparo: Sirva o queijo fatiado com as torradas e tomates."
    },
    {
      nome: "Mix de nuts e frutas secas",
      receita: "Ingredientes: Amêndoas, nozes, castanhas, damasco seco, uva passa. Modo de preparo: Misture tudo em porções controladas (1 punhado)."
    },
    {
      nome: "Pão integral com geleia sem açúcar",
      receita: "Ingredientes: 2 fatias de pão integral, 2 colheres de geleia diet. Modo de preparo: Torre o pão e espalhe a geleia."
    },
    {
      nome: "Vitamina de frutas",
      receita: "Ingredientes: 1 banana, 1/2 mamão, 200ml leite desnatado. Modo de preparo: Bata tudo no liquidificador e sirva gelado."
    },
    {
      nome: "Barra de cereais caseira",
      receita: "Ingredientes: Aveia, mel, frutas secas, castanhas. Modo de preparo: Misture tudo, compacte em forma, leve ao forno por 20 minutos a 180°C, corte em barras."
    }
  ];

  const jantar = [
    {
      nome: "Sopa de legumes com frango",
      receita: "Ingredientes: 100g frango desfiado, cenoura, batata, chuchu, abobrinha, cebola, alho. Modo de preparo: Cozinhe todos os legumes com o frango, tempere com sal, alho e cheiro verde."
    },
    {
      nome: "Omelete de claras com salada",
      receita: "Ingredientes: 3 claras de ovo, tomate, cebola, espinafre, salada verde. Modo de preparo: Bata as claras, adicione os legumes picados, cozinhe na frigideira antiaderente, sirva com salada."
    },
    {
      nome: "Peixe grelhado com legumes",
      receita: "Ingredientes: 150g filé de peixe, brócolis, cenoura, abobrinha, limão. Modo de preparo: Grelhe o peixe temperado com limão, cozinhe os legumes no vapor."
    },
    {
      nome: "Frango desfiado com purê de couve-flor",
      receita: "Ingredientes: 100g frango desfiado, 1 couve-flor, alho, azeite. Modo de preparo: Cozinhe e desfie o frango, cozinhe a couve-flor e amasse como purê, sirva junto."
    },
    {
      nome: "Salada completa com atum",
      receita: "Ingredientes: 1 lata de atum, alface, tomate, pepino, cenoura, milho, azeite, limão. Modo de preparo: Monte a salada com todos os ingredientes, tempere com azeite e limão."
    },
    {
      nome: "Wrap de alface com frango",
      receita: "Ingredientes: Folhas de alface grandes, 100g frango desfiado, tomate, cenoura ralada. Modo de preparo: Use as folhas de alface como wrap, recheie com frango e legumes."
    },
    {
      nome: "Caldo verde com linguiça de frango",
      receita: "Ingredientes: 2 batatas, couve, 1 linguiça de frango, cebola, alho. Modo de preparo: Cozinhe as batatas e amasse, adicione a couve picada e a linguiça em rodelas."
    },
    {
      nome: "Berinjela recheada com carne",
      receita: "Ingredientes: 1 berinjela grande, 100g carne moída, tomate, cebola, queijo light. Modo de preparo: Corte a berinjela ao meio, retire a polpa, recheie com carne refogada, cubra com queijo e gratine."
    },
    {
      nome: "Abobrinha recheada com frango",
      receita: "Ingredientes: 2 abobrinhas, 100g frango desfiado, tomate, queijo light. Modo de preparo: Corte as abobrinhas ao meio, retire o miolo, recheie com frango, cubra com queijo e asse."
    },
    {
      nome: "Sopa de abóbora com gengibre",
      receita: "Ingredientes: 300g abóbora, 1 pedaço de gengibre, cebola, alho, caldo de legumes. Modo de preparo: Cozinhe tudo, bata no liquidificador até ficar cremoso."
    },
    {
      nome: "Frango ao curry com legumes",
      receita: "Ingredientes: 100g frango, curry em pó, leite de coco light, brócolis, cenoura. Modo de preparo: Refogue o frango com curry, adicione leite de coco e legumes, cozinhe até apurar."
    },
    {
      nome: "Peixe ao forno com tomate",
      receita: "Ingredientes: 150g peixe, tomate, cebola, pimentão, ervas. Modo de preparo: Tempere o peixe, cubra com tomate e legumes, asse a 180°C por 25 minutos."
    },
    {
      nome: "Salada Caesar com frango",
      receita: "Ingredientes: Alface romana, 100g frango grelhado, queijo parmesão light, molho caesar light. Modo de preparo: Monte a salada, adicione o frango em tiras e o molho."
    },
    {
      nome: "Creme de espinafre com frango",
      receita: "Ingredientes: 200g espinafre, 100g frango desfiado, creme de leite light, alho. Modo de preparo: Refogue o espinafre, bata com creme de leite, adicione o frango."
    },
    {
      nome: "Tomate recheado com atum",
      receita: "Ingredientes: 2 tomates grandes, 1 lata de atum, milho, ervilha, maionese light. Modo de preparo: Corte a tampa dos tomates, retire as sementes, recheie com atum e legumes."
    },
    {
      nome: "Sopa de lentilha",
      receita: "Ingredientes: 1 xícara de lentilha, cenoura, batata, cebola, alho, linguiça de frango. Modo de preparo: Cozinhe a lentilha com os legumes e linguiça, tempere a gosto."
    },
    {
      nome: "Frango xadrez light",
      receita: "Ingredientes: 100g frango, pimentão, cebola, shoyu light, gergelim. Modo de preparo: Refogue o frango com os legumes, tempere com shoyu, finalize com gergelim."
    },
    {
      nome: "Peixe com crosta de ervas",
      receita: "Ingredientes: 150g peixe, ervas frescas, alho, limão, azeite. Modo de preparo: Tempere o peixe, cubra com ervas picadas, regue com azeite e asse."
    },
    {
      nome: "Omelete de forno com legumes",
      receita: "Ingredientes: 3 ovos, brócolis, tomate, queijo light, cebola. Modo de preparo: Bata os ovos, adicione os legumes, despeje em refratário e asse a 180°C por 20 minutos."
    },
    {
      nome: "Salada de grão de bico",
      receita: "Ingredientes: 1 xícara de grão de bico cozido, tomate, pepino, cebola roxa, azeite, limão. Modo de preparo: Misture todos os ingredientes, tempere com azeite e limão."
    },
    {
      nome: "Frango teriyaki com legumes",
      receita: "Ingredientes: 100g frango, molho teriyaki light, brócolis, cenoura, gergelim. Modo de preparo: Refogue o frango, adicione o molho e legumes, finalize com gergelim."
    },
    {
      nome: "Peixe grelhado com aspargos",
      receita: "Ingredientes: 150g peixe, aspargos, limão, alho, azeite. Modo de preparo: Grelhe o peixe temperado, cozinhe os aspargos no vapor, regue com azeite."
    },
    {
      nome: "Sopa de feijão branco",
      receita: "Ingredientes: 1 xícara de feijão branco, cenoura, aipo, cebola, alho, bacon de peru. Modo de preparo: Cozinhe o feijão com os legumes e bacon, tempere a gosto."
    },
    {
      nome: "Frango com brócolis",
      receita: "Ingredientes: 100g frango, 1 xícara de brócolis, alho, shoyu light. Modo de preparo: Refogue o frango, adicione o brócolis e tempere com alho e shoyu."
    },
    {
      nome: "Salada de quinoa com legumes",
      receita: "Ingredientes: 1/2 xícara de quinoa cozida, tomate, pepino, milho, azeite, limão. Modo de preparo: Misture a quinoa com os legumes picados, tempere com azeite e limão."
    },
    {
      nome: "Peixe com molho de limão",
      receita: "Ingredientes: 150g peixe, suco de 1 limão, alho, ervas, azeite. Modo de preparo: Grelhe o peixe, prepare molho com limão, alho e ervas, regue sobre o peixe."
    },
    {
      nome: "Frango ao alho com couve-flor",
      receita: "Ingredientes: 100g frango, 1 xícara de couve-flor, alho, azeite. Modo de preparo: Refogue o frango com bastante alho, adicione a couve-flor cozida."
    },
    {
      nome: "Sopa de tomate com manjericão",
      receita: "Ingredientes: 4 tomates maduros, cebola, alho, manjericão fresco, caldo de legumes. Modo de preparo: Cozinhe os tomates com temperos, bata no liquidificador, finalize com manjericão."
    },
    {
      nome: "Omelete caprese",
      receita: "Ingredientes: 2 ovos, tomate, mussarela de búfala light, manjericão. Modo de preparo: Faça a omelete, recheie com tomate, queijo e manjericão."
    },
    {
      nome: "Salada mediterrânea com frango",
      receita: "Ingredientes: 100g frango grelhado, alface, tomate, pepino, azeitona, queijo feta light, azeite. Modo de preparo: Monte a salada com todos os ingredientes, tempere com azeite."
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
            Cardápios Completos 🍽️
          </h1>
          <p className="text-lg text-gray-600">
            Clique nos títulos para ver todas as opções e receitas detalhadas
          </p>
        </div>

        <div className="space-y-6">
          {/* Café da Manhã */}
          <Card>
            <CardHeader>
              <Button
                onClick={() => setCafeManhaSelecionado(cafeManhaSelecionado === null ? 0 : null)}
                variant="ghost"
                className="w-full justify-between p-0 h-auto hover:bg-transparent"
              >
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Coffee className="w-6 h-6 text-amber-600" />
                  Café da Manhã
                  {cafeManhaSelecionado === null ? (
                    <ChevronDown className="w-5 h-5 ml-auto" />
                  ) : (
                    <ChevronUp className="w-5 h-5 ml-auto" />
                  )}
                </CardTitle>
              </Button>
              <CardDescription>Comece o dia com energia</CardDescription>
            </CardHeader>
            {cafeManhaSelecionado !== null && (
              <CardContent>
                <div className="grid grid-cols-1 gap-4">
                  {cafeDaManha.map((item, index) => (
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

          {/* Almoço */}
          <Card>
            <CardHeader>
              <Button
                onClick={() => setAlmocoSelecionado(almocoSelecionado === null ? 0 : null)}
                variant="ghost"
                className="w-full justify-between p-0 h-auto hover:bg-transparent"
              >
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <UtensilsCrossed className="w-6 h-6 text-green-600" />
                  Almoço
                  {almocoSelecionado === null ? (
                    <ChevronDown className="w-5 h-5 ml-auto" />
                  ) : (
                    <ChevronUp className="w-5 h-5 ml-auto" />
                  )}
                </CardTitle>
              </Button>
              <CardDescription>Refeição principal do dia</CardDescription>
            </CardHeader>
            {almocoSelecionado !== null && (
              <CardContent>
                <div className="grid grid-cols-1 gap-4">
                  {almoco.map((item, index) => (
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

          {/* Café da Tarde */}
          <Card>
            <CardHeader>
              <Button
                onClick={() => setCafeTardeSelecionado(cafeTardeSelecionado === null ? 0 : null)}
                variant="ghost"
                className="w-full justify-between p-0 h-auto hover:bg-transparent"
              >
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Apple className="w-6 h-6 text-red-600" />
                  Café da Tarde
                  {cafeTardeSelecionado === null ? (
                    <ChevronDown className="w-5 h-5 ml-auto" />
                  ) : (
                    <ChevronUp className="w-5 h-5 ml-auto" />
                  )}
                </CardTitle>
              </Button>
              <CardDescription>Lanche saudável</CardDescription>
            </CardHeader>
            {cafeTardeSelecionado !== null && (
              <CardContent>
                <div className="grid grid-cols-1 gap-4">
                  {cafeDaTarde.map((item, index) => (
                    <Card key={index} className="bg-red-50 hover:bg-red-100 transition-colors">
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

          {/* Jantar */}
          <Card>
            <CardHeader>
              <Button
                onClick={() => setJantarSelecionado(jantarSelecionado === null ? 0 : null)}
                variant="ghost"
                className="w-full justify-between p-0 h-auto hover:bg-transparent"
              >
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Moon className="w-6 h-6 text-indigo-600" />
                  Jantar
                  {jantarSelecionado === null ? (
                    <ChevronDown className="w-5 h-5 ml-auto" />
                  ) : (
                    <ChevronUp className="w-5 h-5 ml-auto" />
                  )}
                </CardTitle>
              </Button>
              <CardDescription>Refeição leve e nutritiva</CardDescription>
            </CardHeader>
            {jantarSelecionado !== null && (
              <CardContent>
                <div className="grid grid-cols-1 gap-4">
                  {jantar.map((item, index) => (
                    <Card key={index} className="bg-indigo-50 hover:bg-indigo-100 transition-colors">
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
