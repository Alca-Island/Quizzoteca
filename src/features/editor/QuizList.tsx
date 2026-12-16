import { useRef, useState, type ChangeEvent } from 'react';
import { useQuizStore } from '../../store/quizStore';
import { Button } from '../../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '../../components/ui/card';
import { Plus, Trash2, Calendar, Download, Upload } from 'lucide-react';
import { QuizEditor } from './QuizEditor';
import { downloadQuizFile, parseQuizFile } from '../../lib/quizFile';
import type { Quiz } from '../../types/quiz';

export function QuizList() {
  const { quizzes, addQuiz, importQuiz, deleteQuiz, setActiveQuiz } = useQuizStore();
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCreateQuiz = () => {
    addQuiz({
      title: 'New Quiz',
      description: 'A brand new quiz waiting for questions.',

    });
  };

  const handleEditQuiz = (id: string) => {
    setActiveQuiz(id);
    setIsEditing(true);
  };

  const handleDeleteQuiz = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this quiz?')) {
      deleteQuiz(id);
    }
  };

  const handleExportQuiz = (e: React.MouseEvent, quiz: Quiz) => {
    e.stopPropagation();
    downloadQuizFile(quiz);
  };

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      importQuiz(parseQuizFile(await file.text()));
    } catch (error) {
      window.alert(error instanceof Error ? error.message : 'Impossibile importare il file.');
    }
  };

  if (isEditing) {
    return <QuizEditor onBack={() => setIsEditing(false)} />;
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-earth">My Quizzes</h2>
          <p className="text-earth-muted mt-1">Manage and create your quiz collection.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportFile}
            className="hidden"
          />
          <Button onClick={() => fileInputRef.current?.click()} className="gap-2" variant="outline">
            <Upload className="size-4" />
            Importa quiz
          </Button>
          <Button onClick={handleCreateQuiz} className="gap-2" variant="premium">
            <Plus className="size-4" />
            Create Quiz
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {quizzes.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center p-12 border border-dashed border-sand rounded-none bg-paper text-center">
            <div className="size-16 rounded-full bg-paper-dim flex items-center justify-center mb-4">
              <Plus className="size-8 text-earth-muted" />
            </div>
            <h3 className="text-lg font-medium text-earth">No quizzes yet</h3>
            <p className="text-earth-muted mt-1 max-w-sm">
              Get started by creating your first quiz. It will be fun, promised!
            </p>
            <Button onClick={handleCreateQuiz} variant="outline" className="mt-4">
              Create your first quiz
            </Button>
          </div>
        )}

        {quizzes.map((quiz) => (
          <Card
            key={quiz.id}
            role="button"
            tabIndex={0}
            aria-label={`Modifica il quiz ${quiz.title}`}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' ')) return;
              event.preventDefault();
              handleEditQuiz(quiz.id);
            }}
            className="group relative cursor-pointer border-outline bg-paper transition-colors hover:border-grass hover:bg-paper-dim focus-visible:outline focus-visible:outline-4 focus-visible:outline-grass"
            onClick={() => handleEditQuiz(quiz.id)}
          >
            <CardHeader>
              <CardTitle className="group-hover:text-grass-dark transition-colors">{quiz.title}</CardTitle>
              <CardDescription className="line-clamp-2 mt-2">
                {quiz.description}
              </CardDescription>
            </CardHeader>

            <CardFooter className="flex justify-between text-xs text-earth-muted mt-auto">
              <div className="flex items-center gap-1">
                <Calendar className="size-3" />
                {new Date(quiz.updatedAt).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-sand px-2 py-1 rounded-full text-earth">
                  {quiz.sections.reduce((acc, s) => acc + s.questions.length, 0)} questions
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Esporta il quiz ${quiz.title}`}
                  title="Esporta quiz"
                  className="h-8 w-8 text-earth-muted hover:text-grass-dark hover:bg-grass/10"
                  onClick={(e) => handleExportQuiz(e, quiz)}
                >
                  <Download className="size-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-earth-muted hover:text-brick hover:bg-brick/10 -mr-2"
                  onClick={(e) => handleDeleteQuiz(e, quiz.id)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
