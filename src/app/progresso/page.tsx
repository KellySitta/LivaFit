"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { 
  ArrowLeft, 
  Camera, 
  TrendingDown, 
  Calendar,
  Ruler,
  Weight,
  Upload,
  Trash2,
  Bell,
  CheckCircle2
} from "lucide-react";

interface ProgressEntry {
  id: string;
  date: string;
  weight: number;
  chest?: number;
  waist?: number;
  hips?: number;
  arms?: number;
  thighs?: number;
  photo?: string;
}

export default function ProgressoPage() {
  const [entries, setEntries] = useState<ProgressEntry[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [notificationEnabled, setNotificationEnabled] = useState(false);
  const [lastEntryDate, setLastEntryDate] = useState<Date | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [currentEntry, setCurrentEntry] = useState<Partial<ProgressEntry>>({
    date: new Date().toISOString().split('T')[0],
    weight: 0,
    chest: 0,
    waist: 0,
    hips: 0,
    arms: 0,
    thighs: 0,
    photo: undefined,
  });

  // Carregar dados do localStorage
  useEffect(() => {
    const savedEntries = localStorage.getItem('progressEntries');
    const savedNotification = localStorage.getItem('progressNotification');
    const savedLastEntry = localStorage.getItem('lastProgressEntry');

    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
    if (savedNotification) {
      setNotificationEnabled(JSON.parse(savedNotification));
    }
    if (savedLastEntry) {
      setLastEntryDate(new Date(savedLastEntry));
    }
  }, []);

  // Verificar se deve notificar (1 vez por semana)
  useEffect(() => {
    if (notificationEnabled && lastEntryDate) {
      const daysSinceLastEntry = Math.floor(
        (new Date().getTime() - lastEntryDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (daysSinceLastEntry >= 7) {
        // Mostrar notificação
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('Hora de registrar seu progresso! 📊', {
            body: 'Já se passou uma semana. Registre suas medidas e foto!',
            icon: '/icon.svg'
          });
        }
      }
    }
  }, [notificationEnabled, lastEntryDate]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentEntry({ ...currentEntry, photo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newEntry: ProgressEntry = {
      id: Date.now().toString(),
      date: currentEntry.date || new Date().toISOString().split('T')[0],
      weight: currentEntry.weight || 0,
      chest: currentEntry.chest,
      waist: currentEntry.waist,
      hips: currentEntry.hips,
      arms: currentEntry.arms,
      thighs: currentEntry.thighs,
      photo: currentEntry.photo,
    };

    const updatedEntries = [...entries, newEntry].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    setEntries(updatedEntries);
    localStorage.setItem('progressEntries', JSON.stringify(updatedEntries));
    localStorage.setItem('lastProgressEntry', new Date().toISOString());
    setLastEntryDate(new Date());

    // Reset form
    setCurrentEntry({
      date: new Date().toISOString().split('T')[0],
      weight: 0,
      chest: 0,
      waist: 0,
      hips: 0,
      arms: 0,
      thighs: 0,
      photo: undefined,
    });
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    const updatedEntries = entries.filter(entry => entry.id !== id);
    setEntries(updatedEntries);
    localStorage.setItem('progressEntries', JSON.stringify(updatedEntries));
  };

  const toggleNotifications = async () => {
    if (!notificationEnabled) {
      // Solicitar permissão para notificações
      if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          setNotificationEnabled(true);
          localStorage.setItem('progressNotification', 'true');
        }
      }
    } else {
      setNotificationEnabled(false);
      localStorage.setItem('progressNotification', 'false');
    }
  };

  const calculateProgress = () => {
    if (entries.length < 2) return null;
    
    const latest = entries[0];
    const oldest = entries[entries.length - 1];
    
    return {
      weightLoss: (oldest.weight - latest.weight).toFixed(1),
      chestChange: oldest.chest && latest.chest ? (oldest.chest - latest.chest).toFixed(1) : null,
      waistChange: oldest.waist && latest.waist ? (oldest.waist - latest.waist).toFixed(1) : null,
      hipsChange: oldest.hips && latest.hips ? (oldest.hips - latest.hips).toFixed(1) : null,
    };
  };

  const progress = calculateProgress();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/">
            <Button variant="outline" size="lg">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Meu Progresso 📊
          </h1>
          <div className="w-24" /> {/* Spacer for centering */}
        </div>

        {/* Notification Toggle */}
        <Card className="mb-8 bg-gradient-to-r from-blue-500 to-purple-500 text-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-6 h-6" />
                <div>
                  <p className="font-semibold">Notificações Semanais</p>
                  <p className="text-sm opacity-90">
                    Receba lembretes para registrar seu progresso
                  </p>
                </div>
              </div>
              <Button
                onClick={toggleNotifications}
                variant={notificationEnabled ? "secondary" : "outline"}
                className={notificationEnabled ? "bg-white text-purple-600" : "border-white text-white"}
              >
                {notificationEnabled ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Ativado
                  </>
                ) : (
                  "Ativar"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Progress Summary */}
        {progress && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <TrendingDown className="w-4 h-4" />
                  Peso Perdido
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{progress.weightLoss} kg</p>
              </CardContent>
            </Card>

            {progress.waistChange && (
              <Card className="bg-gradient-to-br from-orange-500 to-red-600 text-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Ruler className="w-4 h-4" />
                    Cintura
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">-{progress.waistChange} cm</p>
                </CardContent>
              </Card>
            )}

            {progress.chestChange && (
              <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Ruler className="w-4 h-4" />
                    Peitoral
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">-{progress.chestChange} cm</p>
                </CardContent>
              </Card>
            )}

            {progress.hipsChange && (
              <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Ruler className="w-4 h-4" />
                    Quadril
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">-{progress.hipsChange} cm</p>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Add Entry Button */}
        {!showForm && (
          <Card className="mb-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white cursor-pointer hover:shadow-xl transition-all" onClick={() => setShowForm(true)}>
            <CardContent className="py-8 text-center">
              <Camera className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Registrar Novo Progresso</h3>
              <p className="opacity-90">Adicione suas medidas e foto semanal</p>
            </CardContent>
          </Card>
        )}

        {/* Entry Form */}
        {showForm && (
          <Card className="mb-8 shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">Novo Registro de Progresso</CardTitle>
              <CardDescription>
                Preencha suas medidas atuais e adicione uma foto
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Data
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={currentEntry.date}
                      onChange={(e) => setCurrentEntry({ ...currentEntry, date: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weight" className="flex items-center gap-2">
                      <Weight className="w-4 h-4" />
                      Peso Atual (kg) *
                    </Label>
                    <Input
                      id="weight"
                      type="number"
                      step="0.1"
                      placeholder="Ex: 75.5"
                      value={currentEntry.weight || ""}
                      onChange={(e) => setCurrentEntry({ ...currentEntry, weight: parseFloat(e.target.value) })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg flex items-center gap-2">
                    <Ruler className="w-5 h-5" />
                    Medidas Corporais (cm) - Opcional
                  </h4>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="chest">Peitoral</Label>
                      <Input
                        id="chest"
                        type="number"
                        step="0.1"
                        placeholder="Ex: 95"
                        value={currentEntry.chest || ""}
                        onChange={(e) => setCurrentEntry({ ...currentEntry, chest: parseFloat(e.target.value) })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="waist">Cintura</Label>
                      <Input
                        id="waist"
                        type="number"
                        step="0.1"
                        placeholder="Ex: 85"
                        value={currentEntry.waist || ""}
                        onChange={(e) => setCurrentEntry({ ...currentEntry, waist: parseFloat(e.target.value) })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="hips">Quadril</Label>
                      <Input
                        id="hips"
                        type="number"
                        step="0.1"
                        placeholder="Ex: 100"
                        value={currentEntry.hips || ""}
                        onChange={(e) => setCurrentEntry({ ...currentEntry, hips: parseFloat(e.target.value) })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="arms">Braços</Label>
                      <Input
                        id="arms"
                        type="number"
                        step="0.1"
                        placeholder="Ex: 32"
                        value={currentEntry.arms || ""}
                        onChange={(e) => setCurrentEntry({ ...currentEntry, arms: parseFloat(e.target.value) })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="thighs">Coxas</Label>
                      <Input
                        id="thighs"
                        type="number"
                        step="0.1"
                        placeholder="Ex: 55"
                        value={currentEntry.thighs || ""}
                        onChange={(e) => setCurrentEntry({ ...currentEntry, thighs: parseFloat(e.target.value) })}
                      />
                    </div>
                  </div>
                </div>

                {/* Photo Upload */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Camera className="w-4 h-4" />
                    Foto do Progresso - Opcional
                  </Label>
                  <div className="flex flex-col items-center gap-4">
                    {currentEntry.photo ? (
                      <div className="relative">
                        <img 
                          src={currentEntry.photo} 
                          alt="Preview" 
                          className="w-48 h-48 object-cover rounded-lg border-4 border-purple-200"
                        />
                        <button
                          type="button"
                          onClick={() => setCurrentEntry({ ...currentEntry, photo: undefined })}
                          className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={handleUploadClick}
                        className="w-48 h-48 border-4 border-dashed border-purple-300 rounded-lg flex flex-col items-center justify-center gap-2 hover:border-purple-500 hover:bg-purple-50 transition-all"
                      >
                        <Upload className="w-8 h-8 text-purple-500" />
                        <span className="text-sm text-gray-600">Clique para adicionar foto</span>
                      </button>
                    )}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 text-lg"
                  >
                    Salvar Progresso
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowForm(false)}
                    className="px-8"
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* History */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Histórico de Progresso</h2>
          
          {entries.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <Camera className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-xl text-gray-600 mb-2">Nenhum registro ainda</p>
                <p className="text-gray-500">Comece registrando seu primeiro progresso!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {entries.map((entry) => (
                <Card key={entry.id} className="hover:shadow-xl transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Calendar className="w-5 h-5" />
                          {new Date(entry.date).toLocaleDateString('pt-BR')}
                        </CardTitle>
                        <Badge className="mt-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                          {entry.weight} kg
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(entry.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {entry.photo && (
                      <img 
                        src={entry.photo} 
                        alt="Progresso" 
                        className="w-full h-64 object-cover rounded-lg"
                      />
                    )}
                    
                    {(entry.chest || entry.waist || entry.hips || entry.arms || entry.thighs) && (
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        {entry.chest && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Peitoral:</span>
                            <span className="font-semibold">{entry.chest} cm</span>
                          </div>
                        )}
                        {entry.waist && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Cintura:</span>
                            <span className="font-semibold">{entry.waist} cm</span>
                          </div>
                        )}
                        {entry.hips && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Quadril:</span>
                            <span className="font-semibold">{entry.hips} cm</span>
                          </div>
                        )}
                        {entry.arms && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Braços:</span>
                            <span className="font-semibold">{entry.arms} cm</span>
                          </div>
                        )}
                        {entry.thighs && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Coxas:</span>
                            <span className="font-semibold">{entry.thighs} cm</span>
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
