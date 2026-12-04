import { Form, Head } from '@inertiajs/react';
import { useState } from 'react';
import EmpresaValidacaoController from '@/actions/App/Http/Controllers/Coordenacao/EmpresaValidacaoController';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

type Empresa = {
    user_id: number;
    nome: string;
    nif: string;
    area_atividade: string | null;
    estado_validacao: 'pendente' | 'aprovada' | 'rejeitada';
    responsavel: {
        user_id: number;
        user: { nome: string } | null;
    } | null;
};

export default function Empresas({ empresas }: { empresas: Empresa[] }) {
    const total = empresas.length;

    return (
        <>
            <Head title="Empresas novas" />

            <div className="flex flex-col gap-6 px-8 py-8">
                <header className="space-y-0.5">
                    <h1 className="text-[28px] font-semibold text-[#0B2E4F]">
                        Empresas novas
                    </h1>
                    <p className="text-sm text-[#6B7280]">
                        {total === 1
                            ? '1 empresa a aguardar aprovação'
                            : `${total} empresas a aguardar aprovação`}
                    </p>
                </header>

                <div className="overflow-x-auto rounded-md border border-[#D9DEE5] bg-white">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-[#7FA9C5] text-[13px] font-semibold text-[#0B2E4F]">
                            <tr>
                                <th className="px-4 py-3.5 font-semibold">
                                    Empresa
                                </th>
                                <th className="px-4 py-3.5 font-semibold">
                                    NIF
                                </th>
                                <th className="px-4 py-3.5 font-semibold">
                                    Área
                                </th>
                                <th className="px-4 py-3.5 font-semibold">
                                    Monitor responsável
                                </th>
                                <th className="px-4 py-3.5 font-semibold">
                                    Estado
                                </th>
                                <th className="px-4 py-3.5 font-semibold">
                                    Ações
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E3E7EC] text-[#1F2937]">
                            {empresas.map((empresa) => (
                                <EmpresaRow
                                    key={empresa.user_id}
                                    empresa={empresa}
                                />
                            ))}

                            {total === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-4 py-8 text-center text-[#6B7280]"
                                    >
                                        Não há empresas a aguardar aprovação.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <p className="text-[13px] text-[#6B7280]">
                    Só empresas aprovadas ficam visíveis aos alunos e podem
                    publicar ofertas. Rejeitar exige justificação.
                </p>
            </div>
        </>
    );
}

function EmpresaRow({ empresa }: { empresa: Empresa }) {
    return (
        <tr>
            <td className="px-4 py-3.5">{empresa.nome}</td>
            <td className="px-4 py-3.5 tabular-nums">{empresa.nif}</td>
            <td className="px-4 py-3.5">{empresa.area_atividade ?? '—'}</td>
            <td className="px-4 py-3.5">
                {empresa.responsavel?.user?.nome ?? '—'}
            </td>
            <td className="px-4 py-3.5">
                <Badge className="rounded-full border-transparent bg-[#D9C800] px-2.5 text-xs font-medium text-[#3A3500]">
                    Pendente
                </Badge>
            </td>
            <td className="px-4 py-3.5">
                <div className="flex gap-2">
                    <Form
                        {...EmpresaValidacaoController.aprovar.form(
                            empresa.user_id,
                        )}
                        options={{ preserveScroll: true }}
                    >
                        {({ processing }) => (
                            <Button
                                disabled={processing}
                                className="rounded-[4px] bg-[#0A6FC2] px-5 text-white hover:bg-[#085EA6]"
                            >
                                Aprovar
                            </Button>
                        )}
                    </Form>

                    <RejeitarDialog empresa={empresa} />
                </div>
            </td>
        </tr>
    );
}

function RejeitarDialog({ empresa }: { empresa: Empresa }) {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant="outline"
                    className="rounded-[4px] border-[#0A6FC2] px-5 text-[#0A6FC2] hover:bg-[#0A6FC2]/10 hover:text-[#0A6FC2]"
                >
                    Rejeitar
                </Button>
            </DialogTrigger>

            <DialogContent>
                <Form
                    {...EmpresaValidacaoController.rejeitar.form(
                        empresa.user_id,
                    )}
                    options={{ preserveScroll: true }}
                    onSuccess={() => setOpen(false)}
                    resetOnSuccess
                    className="space-y-6"
                >
                    {({ processing, errors }) => (
                        <>
                            <DialogHeader>
                                <DialogTitle>
                                    Rejeitar {empresa.nome}
                                </DialogTitle>
                                <DialogDescription>
                                    A justificação é enviada à empresa por
                                    email.
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-2">
                                <Label
                                    htmlFor={`justificacao-${empresa.user_id}`}
                                >
                                    Justificação
                                </Label>
                                <textarea
                                    id={`justificacao-${empresa.user_id}`}
                                    name="justificacao"
                                    required
                                    rows={4}
                                    aria-invalid={!!errors.justificacao}
                                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:ring-destructive/40"
                                />
                                <InputError message={errors.justificacao} />
                            </div>

                            <DialogFooter className="gap-2">
                                <DialogClose asChild>
                                    <Button type="button" variant="secondary">
                                        Cancelar
                                    </Button>
                                </DialogClose>
                                <Button
                                    type="submit"
                                    variant="destructive"
                                    disabled={processing}
                                >
                                    Rejeitar
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
