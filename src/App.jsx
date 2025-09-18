// App.jsx
import React, { useState } from "react";
import { LayoutDashboard, MessagesSquare, Receipt, FolderKanban, Settings, ShieldCheck } from "lucide-react";
import { Button } from "./components/ui/button";;
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Dashboard, FinanceAI, ProcurementAI, GRC, AdminSettings } from "./Dashboard";

// Import the components from your Dashboard.jsx (export them as named functions there)
import { Shell } from "./Dashboard";
import { KPIGrid } from "./Dashboard";
import { useMock } from "./Dashboard";
import { CustomerHappiness } from "./Dashboard";
import { FinanceAI } from "./Dashboard";
import { ProcurementAI } from "./Dashboard";
import { GRC } from "./Dashboard";
import { AdminSettings } from "./Dashboard";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [active, setActive] = useState("overview");
  const [role, setRole] = useState("Executive");
  const [locale, setLocale] = useState("en");
  const dir = locale === "ar" ? "rtl" : "ltr";
  const { kpis } = useMock();

  const NavButton = ({ value, icon: Icon, label }) => (
    <Button
      variant={active === value ? "default" : "ghost"}
      className="gap-2"
      onClick={() => setActive(value)}
    >
      <Icon className="h-4 w-4" /> {label}
    </Button>
  );

  // role-based visibility
  const canSee = {
    overview: true,
    ch: ["Executive", "Customer Support", "Admin"].includes(role),
    fin: ["Executive", "Finance", "Admin"].includes(role),
    proc: ["Executive", "Procurement", "Admin"].includes(role),
    grc: ["Executive", "Admin"].includes(role),
    admin: ["Admin"].includes(role) || role === "Executive",
  };

  return (
    <div dir={dir}>
      <Shell sidebarOpen={sidebarOpen} onToggleSidebar={() => setSidebarOpen(v => !v)}>
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <div className="flex gap-2">
            {canSee.overview && (
              <NavButton
                value="overview"
                icon={LayoutDashboard}
                label={locale === "ar" ? "نظرة عامة" : "Overview"}
              />
            )}
            {canSee.ch && (
              <NavButton
                value="ch"
                icon={MessagesSquare}
                label={locale === "ar" ? "سعادة العملاء" : "Customer Happiness"}
              />
            )}
            {canSee.fin && (
              <NavButton
                value="fin"
                icon={Receipt}
                label={locale === "ar" ? "المالية" : "Finance"}
              />
            )}
            {canSee.proc && (
              <NavButton
                value="proc"
                icon={FolderKanban}
                label={locale === "ar" ? "المشتريات" : "Procurement"}
              />
            )}
            {canSee.grc && (
              <NavButton
                value="grc"
                icon={ShieldCheck}
                label={locale === "ar" ? "الحوكمة والمخاطر والامتثال" : "GRC"}
              />
            )}
            {canSee.admin && (
              <NavButton
                value="admin"
                icon={Settings}
                label={locale === "ar" ? "الإعدادات" : "Admin"}
              />
            )}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <div className="text-xs text-slate-500">Role</div>
            <select
              className="border rounded-md px-2 py-1 text-sm"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option>Executive</option>
              <option>Customer Support</option>
              <option>Finance</option>
              <option>Procurement</option>
              <option>Admin</option>
            </select>

            <div className="text-xs text-slate-500 ml-3">Language</div>
            <select
              className="border rounded-md px-2 py-1 text-sm"
              value={locale}
              onChange={(e) => setLocale(e.target.value)}
            >
              <option value="en">English (LTR)</option>
              <option value="ar">العربية (RTL)</option>
            </select>
          </div>
        </div>

        {active === "overview" && (
          <div className="space-y-6">
            <KPIGrid items={[...kpis]} />
            <Card>
              <CardHeader>
                <CardTitle>
                  {locale === "ar" ? "نظرة عامة على المشروع" : "Project Overview"}
                </CardTitle>
                <CardDescription>
                  {locale === "ar"
                    ? "النطاق والجدول الزمني ومعالم التنفيذ"
                    : "Scope, timeline & milestones"}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="p-3 rounded-xl bg-slate-50 border">
                  <div className="text-xs text-slate-500">
                    {locale === "ar" ? "النطاق" : "Scope"}
                  </div>
                  <div className="font-medium">
                    Customer Happiness AI, Finance AI, Procurement AI
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border">
                  <div className="text-xs text-slate-500">
                    {locale === "ar" ? "الجدول الزمني" : "Timeline"}
                  </div>
                  <div className="font-medium">8 Weeks – Build/UAT/Go-Live</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border">
                  <div className="text-xs text-slate-500">
                    {locale === "ar" ? "الامتثال" : "Compliance"}
                  </div>
                  <div className="font-medium">UAE North/Central Residency</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>
                  {locale === "ar" ? "نطاق المشاركة المُحدَّث" : "Updated Engagement Scope"}
                </CardTitle>
                <CardDescription>
                  {locale === "ar"
                    ? "تنفيذ شامل مع تحمل المسؤولية عن الامتثال والتدقيق والأمن وفقًا لـ ISO ومعايير ذات صلة"
                    : "Complete deployment with audit, security & compliance ownership per ISO and relevant standards"}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="p-3 rounded-xl bg-slate-50 border">
                  <div className="text-xs text-slate-500">Ownership</div>
                  <div className="font-medium">
                    Implementation + Managed Compliance (End-to-End)
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border">
                  <div className="text-xs text-slate-500">Standards</div>
                  <div className="font-medium">
                    ISO 27001/27017/27701 (configurable)
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border">
                  <div className="text-xs text-slate-500">Accountability</div>
                  <div className="font-medium">RACI defined in GRC module</div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
        {active === "ch" && <CustomerHappiness />}
        {active === "fin" && <FinanceAI />}
        {active === "proc" && <ProcurementAI />}
        {active === "grc" && <GRC />}
        {active === "admin" && <AdminSettings />}
      </Shell>
    </div>
  );
}
