import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Checkbox } from './ui/checkbox';
import { Play, Pause, ChevronLeft, ChevronRight, Music, CheckCircle } from 'lucide-react';

export function DashboardPage() {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minuti in secondi
  const [isRunning, setIsRunning] = useState(false);
  const [currentTask, setCurrentTask] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const tasks = [
    'Impara 3 nuovi accordi base (Do, Re, Mi)',
    'Pratica transizioni tra accordi per 10 minuti',  
    'Suona una canzone semplice per 15 minuti',
    'Rivedi la teoria musicale di base'
  ];

  const taskList = [
    { id: 1, text: 'Studia teoria musicale base', completed: true },
    { id: 2, text: 'Pratica accordi Do-Re-Mi-Fa', completed: true },
    { id: 3, text: 'Impara la canzone "Wonderwall"', completed: false },
    { id: 4, text: 'Esercizi di diteggiatura per 20 min', completed: false }
  ];

  // Timer countdown
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handlePrevTask = () => {
    setCurrentTask(Math.max(0, currentTask - 1));
  };

  const handleNextTask = () => {
    setCurrentTask(Math.min(tasks.length - 1, currentTask + 1));
  };

  const completedTasks = taskList.filter(task => task.completed).length;
  const progressPercentage = (completedTasks / taskList.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonna principale con timer */}
          <div className="lg:col-span-2 space-y-8">
            {/* Timer Sessione di Lavoro */}
            <Card className="bg-white shadow-lg rounded-2xl">
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-lg text-gray-600">
                  Timer Sessione di Lavoro
                </CardTitle>
                <p className="text-sm text-gray-500">
                  Concentrati per 25 minuti sui tuoi obiettivi
                </p>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                {/* Timer Display */}
                <div className="text-6xl font-bold text-gray-900 mb-4">
                  {formatTime(timeLeft)}
                </div>

                {/* Pulsante Start/Pause */}
                <Button
                  onClick={handleStartPause}
                  className="bg-black hover:bg-gray-800 text-white rounded-full px-8 py-3"
                  size="lg"
                >
                  {isRunning ? <Pause size={20} /> : <Play size={20} />}
                  <span className="ml-2">{isRunning ? 'Pause' : 'Start'}</span>
                </Button>

                {/* Selettore Task */}
                <div className="flex items-center justify-center gap-4 bg-gray-50 rounded-full p-2 max-w-md mx-auto">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handlePrevTask}
                    disabled={currentTask === 0}
                    className="rounded-full"
                  >
                    <ChevronLeft size={16} />
                  </Button>
                  
                  <div className="flex-1 text-center px-4">
                    <span className="text-sm font-medium text-gray-700">
                      Task
                    </span>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleNextTask}
                    disabled={currentTask === tasks.length - 1}
                    className="rounded-full"
                  >
                    <ChevronRight size={16} />
                  </Button>
                </div>

                {/* Task corrente */}
                <div className="bg-blue-50 rounded-xl p-4 max-w-lg mx-auto">
                  <p className="text-sm text-gray-700">
                    {tasks[currentTask]}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Box Musica */}
            <Card className="bg-white shadow-lg rounded-2xl">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-16 h-16 bg-black rounded-full flex items-center justify-center cursor-pointer"
                    onClick={() => setIsMusicPlaying(!isMusicPlaying)}
                  >
                    {isMusicPlaying ? <Pause className="text-white" size={24} /> : <Play className="text-white" size={24} />}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Focus Music</h3>
                    <p className="text-sm text-gray-500">Musica rilassante</p>
                  </div>
                  <div className="ml-auto">
                    <Music className="text-gray-400" size={20} />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Progresso Generale */}
            <Card className="bg-white shadow-lg rounded-2xl">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-medium text-gray-900">
                    📈 Progresso Generale
                  </CardTitle>
                  <span className="text-2xl font-bold text-gray-900">
                    {Math.round(progressPercentage)}%
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <Progress 
                  value={progressPercentage} 
                  className="h-3 mb-4"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Task Completati</span>
                  <span>Task Totali</span>
                </div>
                <div className="flex justify-between font-medium text-gray-900">
                  <span className="text-[#00B374]">{completedTasks}</span>
                  <span>{taskList.length}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Colonna laterale con task giornaliere */}
          <div className="lg:col-span-1">
            <Card className="bg-white shadow-lg rounded-2xl sticky top-8">
              <CardHeader>
                <CardTitle className="text-lg font-medium text-gray-900 flex items-center gap-2">
                  <span>⏰</span>
                  Task Giornaliere
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {taskList.map((task) => (
                  <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <Checkbox 
                      checked={task.completed} 
                      className="mt-0.5"
                      disabled
                    />
                    <div className="flex-1">
                      <p className={`text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-700'}`}>
                        {task.text}
                      </p>
                    </div>
                    {task.completed && (
                      <CheckCircle className="text-[#00B374] flex-shrink-0" size={16} />
                    )}
                  </div>
                ))}

                {/* Pulsante per vedere altre task */}
                <div className="pt-4 border-t">
                  <Button variant="ghost" className="w-full text-sm text-gray-600 hover:text-gray-900">
                    +3 altre task
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}