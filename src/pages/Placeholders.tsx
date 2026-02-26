import { Link } from 'react-router-dom';
import { Building2, Users as UsersIcon, BarChart2, FileSearch, LifeBuoy } from 'lucide-react';

const PlaceholderPage = ({
    title, subtitle, badge, icon: Icon, links = [],
}: {
    title: string;
    subtitle: string;
    badge: string;
    icon: React.ElementType;
    links?: { label: string; href: string }[];
}) => (
    <div style={{ fontFamily: 'DM Sans' }}>
        <div className="mb-10">
            <span className="pm-badge mb-3">{badge}</span>
            <div className="flex items-center gap-4 mt-3 mb-2">
                <div className="pm-icon-box w-14 h-14">
                    <Icon className="w-7 h-7" />
                </div>
                <h1 className="text-4xl font-bold text-[#162f3e]" style={{ fontFamily: 'Poppins' }}>{title}</h1>
            </div>
            <p className="text-[#475569] text-base mt-3 max-w-xl">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="pm-card animate-pulse">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 mb-4" />
                    <div className="h-4 bg-slate-100 rounded-full w-3/4 mb-2" />
                    <div className="h-3 bg-slate-100 rounded-full w-1/2 mb-4" />
                    <div className="h-1.5 bg-slate-100 rounded-full w-full mb-1" />
                    <div className="h-1.5 bg-slate-100 rounded-full w-4/5" />
                </div>
            ))}
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap gap-3">
            {links.map(link => (
                <Link key={link.href} to={link.href} className="pm-btn-primary text-sm py-2.5 px-5">
                    {link.label}
                </Link>
            ))}
            <button className="pm-btn-secondary text-sm py-2.5 px-5">
                Expected Outcomes →
            </button>
        </div>
    </div>
);

export const TenderDetail = () => (
    <PlaceholderPage
        title="Tender Detail"
        subtitle="Detailed tender analysis with AI match score breakdown, eligibility, and evidence pages."
        badge="Document Intelligence & Analysis"
        icon={FileSearch}
        links={[{ label: 'Mark as Interested', href: '/tenders' }]}
    />
);

export const Profile = () => (
    <PlaceholderPage
        title="Vendor Profile"
        subtitle="Manage your vendor information, certifications, categories, and geographic preferences."
        badge="Trusted Foundations for Autonomous AI"
        icon={Building2}
    />
);

export const Analytics = () => (
    <PlaceholderPage
        title="Deep Analytics"
        subtitle="Match accuracy, win ratios, and feedback distribution across your organization."
        badge="Operational Analytics from Logs & Time-Series Data"
        icon={BarChart2}
    />
);

export const Users = () => (
    <PlaceholderPage
        title="Access Control"
        subtitle="Manage users, roles, and access levels within your organization."
        badge="Quality, Traceability & Audit Readiness"
        icon={UsersIcon}
    />
);

export const Organizations = () => (
    <PlaceholderPage
        title="Organizations"
        subtitle="Platform-level view of all organizations, subscription statuses, and activity metrics."
        badge="Platform Core Management"
        icon={Building2}
    />
);

export const Subscriptions = () => (
    <PlaceholderPage
        title="Billing & Subscriptions"
        subtitle="Manage subscription plans, billing cycles, and platform-level configurations."
        badge="Finance Ops & Spend Control"
        icon={BarChart2}
    />
);

export const SupportView = () => (
    <PlaceholderPage
        title="Support View"
        subtitle="Read-only access to organization dashboards. No editing permitted."
        badge="Customer Ops, Service Desk & IT Operations"
        icon={LifeBuoy}
    />
);
