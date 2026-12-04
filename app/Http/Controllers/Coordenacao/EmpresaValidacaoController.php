<?php

namespace App\Http\Controllers\Coordenacao;

use App\Http\Controllers\Controller;
use App\Models\Empresa;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EmpresaValidacaoController extends Controller
{
    // lista as empresas pendentes, com o responsável
    public function index(): Response
    {
        $empresas = Empresa::with('responsavel.user')
            ->where('estado_validacao', 'pendente')
            ->get();

        return Inertia::render('coordenacao/empresas', [
            'empresas' => $empresas,
        ]);
    }

    public function aprovar(Request $request, Empresa $empresa): RedirectResponse
    {
        $empresa->aprovar($request->user());

        return back();
    }

    public function rejeitar(Request $request, Empresa $empresa): RedirectResponse
    {
        $validated = $request->validate([
            'justificacao' => ['required', 'string'],
        ]);

        $empresa->rejeitar($request->user(), $validated['justificacao']);

        return back();
    }
}
