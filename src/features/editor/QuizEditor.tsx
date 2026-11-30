import { useState, useEffect } from 'react';
import { useQuizStore } from '../../store/quizStore';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { ArrowLeft, Save, Plus, Trash2, LayoutGrid, CheckCircle2 } from 'lucide-react';
import type { Question, QuestionType, QuizSection } from '../../types/quiz';
import {
  QUESTION_TYPES,
  QUESTION_TYPE_ORDER,
  getQuestionDefinition,
  getQuestionDefinitionByType,
} from '../questions/registry';

interface QuizEditorProps {
  onBack: () => void;
}

export function QuizEditor({ onBack }: QuizEditorProps) {
  const { activeQuizId, quizzes, updateQuiz, addSection, updateSection, deleteSection } = useQuizStore();

  const quiz = quizzes.find((q) => q.id === activeQuizId);

  // Initialize with first section if exists
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

  useEffect(() => {
    if (quiz && quiz.sections.length > 0 && !activeSectionId) {
      setActiveSectionId(quiz.sections[0].id);
    }
  }, [quiz]);

  if (!quiz) return null;

  const [title, setTitle] = useState(quiz.title);
  const [description, setDescription] = useState(quiz.description);

  const activeSection = quiz.sections.find(s => s.id === activeSectionId);

  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved'>('idle');

  const handleSaveMetadata = () => {
    updateQuiz(quiz.id, { title, description });
    setSaveStatus('saved');
    setTimeout(() => setSaveStatus('idle'), 2000);
  };

  const handleAddSection = () => {
    addSection(quiz.id, "Nuovo Tabellone");
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500 h-[calc(100vh-100px)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between flex-none">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full">
            <ArrowLeft className="size-5" />
          </Button>
          <div>
            <div className="flex-1">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border-none bg-transparent text-2xl font-bold text-earth placeholder:text-earth-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-grass"
                placeholder="Quiz Title"
              />
              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border-none bg-transparent text-sm text-earth-muted placeholder:text-earth-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-grass"
                placeholder="Quiz Description"
              />
            </div>
          </div>
        </div>
        <Button
          onClick={handleSaveMetadata}
          variant={saveStatus === 'saved' ? "premium" : "outline"}
          className={`gap-2 transition-all duration-300 ${saveStatus === 'saved' ? 'bg-grass/20 text-grass-dark border-grass/50 hover:bg-grass/30' : ''}`}
        >
          {saveStatus === 'saved' ? (
            <>
              <CheckCircle2 className="size-4 animate-bounce" />
              Saved!
            </>
          ) : (
            <>
              <Save className="size-4" />
              Save Changes
            </>
          )}
        </Button>
      </div>

      <div className="flex flex-1 min-h-0 flex-col gap-6 md:flex-row">
        {/* Left Sidebar: Tabelloni List */}
        <div className="flex w-full flex-none flex-col gap-4 overflow-y-auto border border-outline bg-paper-dim p-4 md:w-1/4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-earth flex items-center gap-2">
              <LayoutGrid className="size-4" />
              Tabelloni
            </h3>
            <Button size="icon" variant="secondary" onClick={handleAddSection} className="rounded-full size-8">
              <Plus className="size-4" />
            </Button>
          </div>

          <div className="flex flex-col gap-2">
            {quiz.sections.map(section => (
              <div
                key={section.id}
                className={`p-3 rounded-none border transition-all cursor-pointer group flex items-center justify-between ${section.id === activeSectionId
                  ? 'bg-grass/20 border-grass/50 text-earth'
                  : 'bg-paper-dim border-sand text-earth-muted hover:border-earth-muted'
                  }`}
                onClick={() => setActiveSectionId(section.id)}
              >
                <input
                  type="text"
                  value={section.title}
                  onChange={(e) => updateSection(quiz.id, section.id, e.target.value)}
                  className="mr-2 w-full border-none bg-transparent font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-grass"
                  onClick={(e) => e.stopPropagation()} // Focus input without re-selecting
                  onFocus={() => setActiveSectionId(section.id)}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-6 opacity-100 text-earth-muted group-hover:opacity-100 group-focus-within:opacity-100 hover:text-brick sm:opacity-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    const confirm = window.confirm("Cancellare questo tabellone e le sue domande?");
                    if (confirm) deleteSection(quiz.id, section.id);
                  }}
                >
                  <Trash2 className="size-3" />
                </Button>
              </div>
            ))}
            {quiz.sections.length === 0 && (
              <div className="text-sm text-earth-muted text-center py-8 italic">
                Nessun tabellone. <br /> Clicca + per iniziare.
              </div>
            )}
          </div>
        </div>

        {/* Right Content: Selected Tabellone Content */}
        <div className="min-h-0 flex-1 overflow-y-auto pr-2">
          {!activeSection ? (
            <div className="h-full flex flex-col items-center justify-center text-earth-muted space-y-4">
              <LayoutGrid className="size-16 opacity-20" />
              <p>Seleziona un Tabellone per modificarne le domande</p>
            </div>
          ) : (
            <SectionEditor
              quizId={quiz.id}
              section={activeSection}
            />
          )}
        </div>
      </div>

      {/* Metadata Drawer or similar could go here if needed, but keeping text inputs at top might be enough */}
    </div>
  );
}

// Sub-component for editing a specific section's questions
function SectionEditor({ quizId, section }: { quizId: string, section: QuizSection }) {
  const { addQuestion, updateQuestion, deleteQuestion } = useQuizStore();



  const handleAddQuestion = (type: QuestionType) => {
    addQuestion(quizId, section.id, getQuestionDefinitionByType(type).createDefault());
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between bg-paper-dim p-4 rounded-none border border-outline sticky top-0 z-10 ">
        <div>
          <h2 className="text-xl font-bold text-earth">{section.title}</h2>
          <p className="text-xs text-earth-muted">{section.questions.length} domande</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {QUESTION_TYPE_ORDER.map((type) => (
            <Button key={type} onClick={() => handleAddQuestion(type)} variant="secondary" size="sm" className="gap-2">
              <Plus className="size-4" />
              {QUESTION_TYPES[type].label}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {section.questions.map((question, index) => (
          <QuestionItem
            key={question.id}
            question={question}
            index={index}
            onUpdate={(updates) => updateQuestion(quizId, section.id, question.id, updates)}
            onDelete={() => deleteQuestion(quizId, section.id, question.id)}
          />
        ))}
      </div>
    </div>
  );
}

function QuestionItem({
  question,
  index,
  onUpdate,
  onDelete
}: {
  question: Question;
  index: number;
  onUpdate: (updates: Partial<Question>) => void;
  onDelete: () => void;
}) {
  const Editor = getQuestionDefinition(question)?.Editor;

  return (
    <Card className="bg-paper-dim border-outline hover:border-grass/20 transition-colors">
      <CardContent className="pt-6 flex gap-4">
        <div className="flex-none flex flex-col items-center gap-2">
          <div className="size-8 rounded-full bg-sand flex items-center justify-center text-sm font-bold text-earth-muted">
            {index + 1}
          </div>
        </div>

        <div className="flex-1 space-y-4">

          {Editor ? (
            <Editor question={question} onUpdate={onUpdate} />
          ) : (
            <p className="text-sm text-earth-muted italic">Tipo di domanda non supportato.</p>
          )}
        </div>

        <div className="flex-none">
          <Button variant="ghost" size="icon" onClick={onDelete} className="text-earth-muted hover:text-brick">
            <Trash2 className="size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
