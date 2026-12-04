import { Link, usePage } from '@inertiajs/react';
import { Bell } from 'lucide-react';
import { useLayoutEffect } from 'react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { UserMenuContent } from '@/components/user-menu-content';
import { useInitials } from '@/hooks/use-initials';
import { cn } from '@/lib/utils';
import { index as empresasIndex } from '@/routes/coordenacao/empresas';

type NavItem = {
    title: string;
    href?: string;
};

// as que ainda não têm página ficam sem link
const navItems: NavItem[] = [
    { title: 'Empresas novas', href: empresasIndex().url },
    { title: 'Relatórios' },
    { title: 'Mensagens' },
    { title: 'Notificações' },
];

// o design da coordenação é só claro: tira o modo escuro enquanto a página está aberta
function useForcarModoClaro() {
    useLayoutEffect(() => {
        const html = document.documentElement;
        const estavaEscuro = html.classList.contains('dark');
        const colorScheme = html.style.colorScheme;

        html.classList.remove('dark');
        html.style.colorScheme = 'light';

        return () => {
            html.classList.toggle('dark', estavaEscuro);
            html.style.colorScheme = colorScheme;
        };
    }, []);
}

export default function CoordenacaoLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    useForcarModoClaro();

    return (
        <div className="flex min-h-svh bg-[#F1F3F5] text-[#1F2937]">
            <Sidebar />

            <div className="flex min-w-0 flex-1 flex-col">
                <Topbar />
                <main className="flex-1">{children}</main>
            </div>
        </div>
    );
}

function Sidebar() {
    const { url } = usePage();

    return (
        <aside className="hidden w-60 shrink-0 flex-col bg-[#0B3157] md:flex">
            <Link href={empresasIndex()} className="block px-6 pt-8 pb-10">
                <img
                    src="/images/logo-dark.png"
                    alt="ISTEConnect, Portal de Estágios"
                    className="h-auto w-full"
                />
            </Link>

            <nav className="flex flex-col gap-1 px-4">
                {navItems.map((item) => {
                    const ativo = !!item.href && url.startsWith(item.href);
                    const classes = cn(
                        'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-white',
                        ativo
                            ? 'bg-[#0A6FC2]'
                            : item.href && 'hover:bg-white/10',
                    );
                    const conteudo = (
                        <>
                            <span className="size-3.5 shrink-0 rounded-[3px] bg-[#13B5EA]" />
                            {item.title}
                        </>
                    );

                    return item.href ? (
                        <Link
                            key={item.title}
                            href={item.href}
                            className={classes}
                            aria-current={ativo ? 'page' : undefined}
                        >
                            {conteudo}
                        </Link>
                    ) : (
                        <span
                            key={item.title}
                            className={cn(classes, 'cursor-default')}
                            aria-disabled
                        >
                            {conteudo}
                        </span>
                    );
                })}
            </nav>
        </aside>
    );
}

function Topbar() {
    const { auth } = usePage().props;
    const getInitials = useInitials();

    return (
        <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-[#E3E7EC] bg-white px-8">
            <input
                type="search"
                placeholder="Pesquisar"
                aria-label="Pesquisar"
                className="h-10 w-full max-w-[380px] rounded-full bg-[#F1F3F5] px-4 text-sm text-[#1F2937] outline-none placeholder:text-[#6B7280] focus-visible:ring-2 focus-visible:ring-[#0A6FC2]/40"
            />

            <div className="flex items-center gap-4">
                <button
                    type="button"
                    aria-label="Notificações"
                    className="flex size-10 items-center justify-center rounded-full bg-[#F1F3F5] text-[#1F2937] hover:bg-[#E5E8EC]"
                >
                    <Bell className="size-[18px]" />
                </button>

                {auth.user && (
                    <DropdownMenu>
                        <DropdownMenuTrigger className="flex items-center gap-3 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#0A6FC2]/40">
                            <span className="flex size-9 items-center justify-center rounded-full bg-[#7FA9C5] text-xs font-semibold text-white">
                                {getInitials(auth.user.nome)}
                            </span>
                            <span className="text-sm font-medium text-[#1F2937]">
                                {auth.user.nome}
                            </span>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="min-w-56">
                            <UserMenuContent user={auth.user} />
                        </DropdownMenuContent>
                    </DropdownMenu>
                )}
            </div>
        </header>
    );
}
