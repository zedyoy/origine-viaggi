import { Button } from './ui/button';

interface AppHeaderProps {
  activeView: 'objetivo' | 'dashboard';
  onViewChange: (view: 'objetivo' | 'dashboard') => void;
}

export function AppHeader({ activeView, onViewChange }: AppHeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo al centro */}
        <div className="flex-1" />
        <div className="text-center">
          <h1 className="text-xl font-semibold text-gray-800">
            InteractiveVerse.Focus
          </h1>
        </div>
        
        {/* Menu di navigazione */}
        <div className="flex-1 flex justify-end items-center gap-3">
          <Button
            variant={activeView === 'dashboard' ? 'default' : 'outline'}
            onClick={() => onViewChange('dashboard')}
            className="bg-[#0067F2] hover:bg-[#0052CC] text-white px-6"
          >
            Dashboard
          </Button>
          <Button
            variant={activeView === 'objetivo' ? 'default' : 'outline'}
            onClick={() => onViewChange('objetivo')}
            className="bg-[#0067F2] hover:bg-[#0052CC] text-white px-6"
          >
            Nuovo Obiettivo
          </Button>
        </div>
        
        {/* Data in alto a destra */}
        <div className="absolute top-4 right-6 text-sm text-gray-500">
          martedì 16 settembre 2025
        </div>
      </div>
    </header>
  );
}