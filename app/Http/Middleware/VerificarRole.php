<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class VerificarRole
{
    /**
     * Deixa passar só quem tem pelo menos um dos roles indicados na rota.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        foreach ($roles as $role) {
            if ($user?->temRole($role)) {
                return $next($request);
            }
        }

        abort(403, 'Não tens permissão para aceder a esta página.');
    }
}
