import { Link } from 'react-router-dom';
import { ArrowLeft, Building2, ShieldCheck, TimerReset, Users } from 'lucide-react';
import { Card } from '@/shared/components/ui/Card';
import { SEO } from '@/shared/components/seo/SEO';
import { ROUTES } from '@/config/routes';

interface AuthShellProps {
  title: string;
  description: string;
  seoTitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const highlights = [
  {
    icon: ShieldCheck,
    title: 'Secure access',
    description: 'Role-based admin controls for operations, payroll, and workforce data.'
  },
  {
    icon: Users,
    title: 'Team oversight',
    description: 'Track companies, managers, and field workers from one control panel.'
  },
  {
    icon: TimerReset,
    title: 'Faster recovery',
    description: 'Password and verification flows stay inside the dashboard experience.'
  }
];

export function AuthShell({
  title,
  description,
  seoTitle,
  children,
  footer
}: AuthShellProps) {
  return (
    <>
      <SEO title={seoTitle} description={description} />

      <div className="min-h-screen bg-[#EDF3F7]">
        <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[minmax(620px,1.15fr)_minmax(460px,0.85fr)]">
          <section className="relative overflow-hidden bg-[#123D57] px-6 py-8 text-white sm:px-10 lg:px-14 lg:py-12 xl:px-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(39,174,96,0.18),_transparent_28%),linear-gradient(135deg,_rgba(255,255,255,0.03),_transparent_40%)]" />
            <div className="relative mx-auto flex h-full w-full max-w-[760px] flex-col">
              <div className="flex items-center justify-between gap-4">
                <Link
                  to={ROUTES.HOME}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to dashboard
                </Link>

                <div className="inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#123D57]">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div className="hidden text-left sm:block">
                    <div className="text-sm font-semibold leading-none text-white">FinisPro</div>
                    <div className="mt-1 text-xs leading-none text-white/65">Admin Suite</div>
                  </div>
                </div>
              </div>

              <div className="mt-12 max-w-[620px] lg:mt-16">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-white/80">
                  <Building2 className="h-3.5 w-3.5" />
                  FinisPro Admin Access
                </div>
                <h1 className="mt-6 max-w-[12ch] text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl xl:text-[4.25rem]">
                  Built for construction teams that need one clean control center.
                </h1>
                <p className="mt-6 max-w-[560px] text-base leading-8 text-white/78">
                  Access project operations, company records, workforce tracking, and financial workflows from a single admin workspace.
                </p>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {highlights.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h2 className="mt-4 text-sm font-semibold">{item.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-white/72">{item.description}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-auto hidden pt-10 lg:block">
                <Card className="max-w-[520px] rounded-2xl border-white/10 bg-white/10 p-6 text-white shadow-none">
                  <div className="text-sm font-semibold">Operational snapshot</div>
                  <div className="mt-5 grid grid-cols-3 gap-6">
                    <div>
                      <div className="text-2xl font-bold">48</div>
                      <div className="mt-1 text-xs text-white/70">Active projects</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">324</div>
                      <div className="mt-1 text-xs text-white/70">Workers tracked</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">98.2%</div>
                      <div className="mt-1 text-xs text-white/70">Attendance rate</div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </section>

          <section className="relative flex items-center justify-center overflow-hidden px-4 py-8 sm:px-8 lg:px-12 xl:px-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(29,79,109,0.08),_transparent_26%),radial-gradient(circle_at_bottom_left,_rgba(18,61,87,0.06),_transparent_32%)]" />
            <div className="relative w-full max-w-[460px]">
              <Card className="rounded-[28px] border border-white/70 bg-white/92 shadow-[0_24px_80px_rgba(15,23,42,0.10)] backdrop-blur">
                <div className="p-8 sm:p-10">
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-[2rem]">{title}</h2>
                    <p className="mt-2 text-sm leading-7 text-gray-500">{description}</p>
                  </div>

                  {children}

                  {footer ? <div className="mt-6 border-t border-gray-100 pt-5">{footer}</div> : null}
                </div>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
