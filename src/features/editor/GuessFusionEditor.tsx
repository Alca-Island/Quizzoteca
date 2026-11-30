import type { GuessFusionQuestion } from '../../types/quiz';
import { Card } from '../../components/ui/card';

interface GuessFusionEditorProps {
    question: GuessFusionQuestion;
    onUpdate: (updates: Partial<GuessFusionQuestion>) => void;
}

export function GuessFusionEditor({ question, onUpdate }: GuessFusionEditorProps) {
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <label className="text-sm font-medium text-earth">Question Text / Title</label>
                <input
                    type="text"
                    value={question.text}
                    onChange={(e) => onUpdate({ text: e.target.value })}
                    className="w-full bg-paper border border-sand rounded-none px-4 py-2 text-earth focus:outline-none focus:ring-2 focus:ring-grass/50"
                    placeholder="e.g. Who are fused in this image?"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-earth">Fusion Image URL</label>
                        <input
                            type="text"
                            value={question.imageUrl || ''}
                            onChange={(e) => onUpdate({ imageUrl: e.target.value })}
                            className="w-full bg-paper border border-sand rounded-none px-4 py-2 text-earth focus:outline-none focus:ring-2 focus:ring-grass/50"
                            placeholder="https://..."
                        />
                    </div>

                    <Card className="aspect-square bg-paper rounded-none border border-sand flex items-center justify-center overflow-hidden">
                        {question.imageUrl ? (
                            <img src={question.imageUrl} alt="Preview" className="w-full h-full object-contain" />
                        ) : (
                            <div className="text-earth-muted">Image Preview</div>
                        )}
                    </Card>
                </div>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-earth">Hidden Answer #1</label>
                        <input
                            type="text"
                            value={question.answer1 || ''}
                            onChange={(e) => onUpdate({ answer1: e.target.value })}
                            className="w-full bg-paper border border-sand rounded-none px-4 py-2 text-earth focus:outline-none focus:ring-2 focus:ring-grass/50"
                            placeholder="First Character/Component"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-earth">Hidden Answer #2</label>
                        <input
                            type="text"
                            value={question.answer2 || ''}
                            onChange={(e) => onUpdate({ answer2: e.target.value })}
                            className="w-full bg-paper border border-sand rounded-none px-4 py-2 text-earth focus:outline-none focus:ring-2 focus:ring-grass/50"
                            placeholder="Second Character/Component"
                        />
                    </div>

                    <div className="p-4 rounded-none bg-grass/10 border border-grass/20 text-sm text-grass-dark">
                        <p>These answers will be hidden during gameplay until you reveal them by clicking the image.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
