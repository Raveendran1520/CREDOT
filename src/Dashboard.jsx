import React, { useState } from "react";
import {
  LayoutDashboard,
  MessagesSquare,
  Receipt,
  FolderKanban,
  Settings,
  Search,
  Bell,
  ChevronRight,
  ChevronLeft,
  Upload,
  Download,
  Bot,
  BadgeCheck,
  Clock4,
  AlertTriangle,
  PhoneCall,
  Globe,
  Headphones,
  PlayCircle,
  Languages,
  ShieldCheck,
  MessageSquareQuote,
  BookOpen,
  CheckCircle2,
  Filter,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

// shadcn/ui components (local paths)
import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Badge } from "./components/ui/badge";
import { Separator } from "./components/ui/separator";

// missing components from your errors
import { Label } from "./components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "./components/ui/select";
import { Textarea } from "./components/ui/textarea";
import { Switch } from "./components/ui/switch";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "./components/ui/table";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "./components/ui/tabs";

// ===== Mock Data Generators =====
const useMock = () => {
  const kpis = [
    { label: "Tickets Today", value: 128, icon: MessagesSquare },
    { label: "Avg. First Response", value: "3m 20s", icon: Clock4 },
    { label: "CSAT", value: "94%", icon: BadgeCheck },
    { label: "Escalations", value: 7, icon: AlertTriangle },
  ];

  const financeKPIs = [
    { label: "Revenue (MTD)", value: "$1.2M", icon: Receipt },
    { label: "Expenses (MTD)", value: "$820k", icon: Receipt },
    { label: "AR Aging > 30d", value: "$210k", icon: Clock4 },
    { label: "AP Due < 7d", value: "$95k", icon: AlertTriangle },
  ];

  const volume = [
    { name: "Mon", tickets: 92 },
    { name: "Tue", tickets: 110 },
    { name: "Wed", tickets: 125 },
    { name: "Thu", tickets: 140 },
    { name: "Fri", tickets: 132 },
  ];

  // For FinanceAI
  const arAging = [
    { bucket: "0-15", amount: 450000 },
    { bucket: "16-30", amount: 300000 },
    { bucket: "31-45", amount: 200000 },
    { bucket: "46-60", amount: 120000 },
    { bucket: ">60", amount: 80000 },
  ];

  // For ProcurementAI
  const procurementKPIs = [
    { label: "Suppliers Onboarded", value: 84, icon: Globe },
    { label: "Active RFPs", value: 12, icon: FolderKanban },
    { label: "Contracts Renewing", value: 5, icon: Receipt },
    { label: "Spend Under Mgmt", value: "$4.2M", icon: BadgeCheck },
  ];
  const suppliers = [
    { name: "Alpha Components", category: "Electronics", risk: "Low", score: 85 },
    { name: "Beta Semicon", category: "Electronics", risk: "Medium", score: 72 },
    { name: "Gamma Packaging", category: "Packaging", risk: "High", score: 60 },
  ];

  // For Customer Happiness
  const tickets = [
    { id: "T-1001", channel: "WhatsApp", lang: "EN", subject: "Refund request", sla: "2h", state: "Open", customer: "John D" },
    { id: "T-1002", channel: "Voice", lang: "EN", subject: "Login issue", sla: "1h", state: "Closed", customer: "Alice W" },
    { id: "T-1003", channel: "Web", lang: "HI", subject: "Order delay", sla: "4h", state: "Open", customer: "Ravi K" },
  ];

  return { kpis, financeKPIs, volume, arAging, procurementKPIs, suppliers, tickets };
};

// ===== Shared UI building blocks =====
const Shell: React.FC<{ 
  children: React.ReactNode; 
  onToggleSidebar: () => void; 
  sidebarOpen: boolean;
  activePage: string;
  setActivePage: (page: string) => void;
}> = ({
  children,
  onToggleSidebar,
  sidebarOpen,
  activePage,
  setActivePage,
}) => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900">
    <div className="flex">
      <aside
        className={`h-screen sticky top-0 shrink-0 transition-all ${
          sidebarOpen ? "w-72" : "w-20"
        } bg-white/80 backdrop-blur border-r border-slate-200`}
      >
        <div className="p-4 flex items-center gap-3">
          <div className="h-9 w-9 rounded-2xl bg-slate-900 text-white grid place-items-center font-bold">IN</div>
          {sidebarOpen && (
            <div className="leading-tight">
              <div className="font-semibold">Innodatatics</div>
              <div className="text-xs text-slate-500">AI | GenAI | BI</div>
            </div>
          )}
        </div>

        {/* ✅ Sidebar Nav with active state */}
        <nav className="px-2 space-y-1">
          {[
            { icon: LayoutDashboard, label: "Overview" },
            { icon: MessagesSquare, label: "Customer Happiness AI" },
            { icon: Receipt, label: "Finance AI" },
            { icon: FolderKanban, label: "Procurement AI" },
            { icon: Settings, label: "Admin" },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <Button
                key={idx}
                variant={activePage === item.label ? "secondary" : "ghost"}
                className="w-full justify-start gap-3"
                onClick={() => setActivePage(item.label)}  // <-- now changes page
              >
                <Icon className="h-4 w-4" />
                {sidebarOpen && item.label}
              </Button>
            );
          })}
        </nav>

        {/* Quick Actions (unchanged) */}
        <div className="absolute bottom-3 left-0 right-0 px-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Quick Actions</CardTitle>
              <CardDescription>Try the flows</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2">
              <Button variant="secondary" size="sm">
                <Bot className="h-4 w-4 mr-2" />
                Simulate
              </Button>
              <Button variant="secondary" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Import
              </Button>
              <Button variant="secondary" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="secondary" size="sm">
                <BadgeCheck className="h-4 w-4 mr-2" />
                UAT
              </Button>
            </CardContent>
          </Card>
        </div>
      </aside>

      <main className="flex-1 p-4 md:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={onToggleSidebar}>
              {sidebarOpen ? <ChevronLeft /> : <ChevronRight />}
            </Button>
            <h1 className="text-xl md:text-2xl font-semibold">CREDOT – Three Use Cases</h1>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Input className="pl-8 w-56" placeholder="Search…" />
              <Search className="h-4 w-4 absolute left-2 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
            <Button variant="ghost" size="icon">
              <Bell />
            </Button>
            <Button className="rounded-2xl">Go Live</Button>
          </div>
        </div>

        <Separator className="my-4" />
        {children}
      </main>
    </div>
  </div>
);

const KPIGrid: React.FC<{ items: Array<{ label: string; value: any; icon: any }> }> = ({ items }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {items.map((k, i) => {
      const Icon = k.icon;
      return (
        <Card key={i} className="shadow-sm">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">{k.label}</CardTitle>
            <Icon className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{k.value}</div>
          </CardContent>
        </Card>
      );
    })}
  </div>
);

// ===== Main exported page/component =====
export function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState("Overview"); // ✅ controlled by sidebar
  const { kpis, financeKPIs, volume } = useMock();

  // Render content for activePage
  const renderPage = () => {
    switch (activePage) {
      case "Overview":
        return (
          <>
            <KPIGrid items={kpis} />
            <div className="my-6" />
            <KPIGrid items={financeKPIs} />
            <div className="mt-6 bg-white p-4 rounded-lg shadow">
              <h3 className="font-medium mb-2">Tickets (week)</h3>
              <div style={{ width: "100%", height: 160 }}>
                <ResponsiveContainer>
                  <BarChart data={volume}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="tickets" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        );
      case "Customer Happiness AI":
        return <CustomerHappiness />;
      case "Finance AI":
        return <FinanceAI />;
      case "Procurement AI":
        return <ProcurementAI />;
      case "Admin":
        return <AdminSettings />;
      default:
        return null;
    }
  };

  return (
    <Shell
      sidebarOpen={sidebarOpen}
      onToggleSidebar={() => setSidebarOpen((s) => !s)}
      activePage={activePage}       // ✅ pass down
      setActivePage={setActivePage}// ✅ pass down
    >
      {renderPage()}
    </Shell>
  );
}

// ====== Customer Happiness AI Area ======
function CustomerHappiness() {
  const { kpis, volume, tickets } = useMock();
  const [selected, setSelected] = useState(tickets[0]);

  return (
    <div className="space-y-6">
      <KPIGrid items={kpis} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Omnichannel Volume (MTWTF)</CardTitle>
            <CardDescription>WhatsApp / Voice / Web</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={volume}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="whatsapp" stackId="a" />
                <Bar dataKey="voice" stackId="a" />
                <Bar dataKey="web" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Quick Simulator</CardTitle>
            <CardDescription>Test flows & languages</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Label>Channel</Label>
            <Select defaultValue="whatsapp">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="whatsapp"><MessagesSquare className="inline h-4 w-4 mr-2"/>WhatsApp</SelectItem>
                <SelectItem value="voice"><PhoneCall className="inline h-4 w-4 mr-2"/>Voice</SelectItem>
                <SelectItem value="web"><Globe className="inline h-4 w-4 mr-2"/>Web</SelectItem>
                <SelectItem value="kiosk"><Headphones className="inline h-4 w-4 mr-2"/>Kiosk</SelectItem>
              </SelectContent>
            </Select>
            <Label className="mt-2">Language</Label>
            <Select defaultValue="en">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="ar">Arabic</SelectItem>
                <SelectItem value="hi">Hindi</SelectItem>
              </SelectContent>
            </Select>
            <Label className="mt-2">User Prompt</Label>
            <Textarea placeholder="e.g., I’d like to cancel and request a refund" />
            <div className="flex items-center justify-between">
              <Button className="gap-2"><PlayCircle className="h-4 w-4"/>Run</Button>
              <div className="flex items-center gap-2 text-xs text-slate-500"><Languages className="h-4 w-4"/>Auto-translate<Switch defaultChecked /></div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Active Tickets</CardTitle>
            <CardDescription>With SLA targets</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Channel</TableHead>
                  <TableHead>SLA</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tickets.map(t => (
                  <TableRow key={t.id} className="cursor-pointer hover:bg-slate-50" onClick={()=>setSelected(t)}>
                    <TableCell className="font-medium">{t.id}</TableCell>
                    <TableCell>{t.channel}</TableCell>
                    <TableCell><Badge variant={t.state === "Open"?"default":"secondary"}>{t.sla}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Case Workspace</CardTitle>
            <CardDescription>Agent tools, knowledge, escalation</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center justify-between">
                <div className="font-medium">{selected.id} – {selected.subject}</div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="secondary"><BookOpen className="h-4 w-4 mr-1"/>KB</Button>
                  <Button size="sm" variant="secondary"><ShieldCheck className="h-4 w-4 mr-1"/>Comply</Button>
                  <Button size="sm" className="gap-1"><MessageSquareQuote className="h-4 w-4"/>AI Reply</Button>
                </div>
              </div>
              <div className="rounded-xl border p-3 min-h-[160px] bg-white">
                <p className="text-sm text-slate-600">Customer ({selected.channel}/{selected.lang}): {selected.subject}</p>
                <div className="mt-2 p-2 rounded bg-slate-50 text-xs">AI Draft: "I can help with that cancellation. May I confirm your order ID and refund method?"</div>
              </div>
              <div className="flex gap-2">
                <Input placeholder="Type agent response…" />
                <Button>Send</Button>
              </div>
            </div>
            <div className="space-y-3">
              <Card>
                <CardHeader className="pb-2"><CardTitle className="text-sm">SLA & Escalation</CardTitle></CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex items-center justify-between"><span>First Response</span><Badge>15m</Badge></div>
                  <div className="flex items-center justify-between"><span>Resolution</span><Badge variant="secondary">2h</Badge></div>
                  <Button size="sm" variant="destructive" className="w-full mt-2"><AlertTriangle className="h-4 w-4 mr-1"/>Escalate</Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2"><CardTitle className="text-sm">Customer Profile</CardTitle></CardHeader>
                <CardContent className="text-sm space-y-1">
                  <div><span className="font-medium">Name:</span> {selected.customer}</div>
                  <div><span className="font-medium">History:</span> 3 tickets (YTD)</div>
                  <div><span className="font-medium">Sentiment:</span> Neutral</div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ====== Finance AI Area ======
export function FinanceAI() {
  const { financeKPIs, arAging } = useMock();
  const pieData = [
    { name: "Payroll", value: 38 },
    { name: "Vendors", value: 42 },
    { name: "Ops", value: 20 },
  ];
  const COLORS = ["#0ea5e9", "#22c55e", "#f59e0b"]; // palette provided by environment

  return (
    <div className="space-y-6">
      <KPIGrid items={financeKPIs} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>AR Aging</CardTitle>
            <CardDescription>Concentration by bucket (USD)</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={arAging}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="bucket" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Expense Mix (MTD)</CardTitle>
            <CardDescription>Auto-classified by Finance AI</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80}>
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="reports" className="w-full">
        <TabsList className="flex flex-wrap">
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="budgeting">Budgeting</TabsTrigger>
          <TabsTrigger value="audit">Audit & Compliance</TabsTrigger>
          <TabsTrigger value="payroll">Payroll</TabsTrigger>
          <TabsTrigger value="ap">AP / Vendors</TabsTrigger>
          <TabsTrigger value="ar">AR / Invoices</TabsTrigger>
        </TabsList>
        <TabsContent value="reports">
          <Card>
            <CardHeader><CardTitle>Financial Reports</CardTitle><CardDescription>Generate with Azure OpenAI & Fabric</CardDescription></CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Prompt</Label>
                <Textarea placeholder="Summarize MTD P&L variance vs budget and list top 3 drivers" />
                <div className="flex gap-2">
                  <Button className="gap-2"><Bot className="h-4 w-4"/>Generate</Button>
                  <Button variant="secondary" className="gap-2"><Download className="h-4 w-4"/>Export PDF</Button>
                </div>
              </div>
              <div className="rounded-xl border p-4 bg-white text-sm">
                <div className="font-medium mb-2">AI Draft</div>
                <p>Revenue is ahead of plan by 6.3% driven by Region A new logos. COGS favourable by 1.2% from procurement savings. Opex higher in marketing (+$42k). Risks: AR aging 31–45 bucket concentration.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="budgeting">
          <Card>
            <CardHeader><CardTitle>Budget Planner</CardTitle><CardDescription>Top-down & bottom-up with scenario toggles</CardDescription></CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Scenario</Label>
                <Select defaultValue="base"><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>
                  <SelectItem value="base">Base</SelectItem>
                  <SelectItem value="stretch">Stretch</SelectItem>
                  <SelectItem value="downside">Downside</SelectItem>
                </SelectContent></Select>
                <Label>Growth %</Label>
                <Input type="number" defaultValue={8} />
                <Label>COGS %</Label>
                <Input type="number" defaultValue={42} />
                <Button className="mt-2">Recalculate</Button>
              </div>
              <div className="md:col-span-2 h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={[{m:"Jan",rev:100},{m:"Feb",rev:108},{m:"Mar",rev:118}]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="m" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="rev" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="audit">
          <Card>
            <CardHeader><CardTitle>Audit & Compliance Agent</CardTitle><CardDescription>Policy checks, GL anomalies, attachments via Doc Intelligence</CardDescription></CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Upload Sample Ledger / Invoice</Label>
                <Input type="file" />
                <Button variant="secondary" className="gap-2"><Upload className="h-4 w-4"/>Run Checks</Button>
              </div>
              <div className="rounded-xl border p-4 bg-white text-sm">
                <div className="font-medium mb-2">Findings</div>
                <ul className="list-disc pl-5 space-y-1">
                  <li>3 invoices missing PO references</li>
                  <li>1 duplicate vendor bill flagged</li>
                  <li>Policy variance: travel expense beyond cap (+$180)</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="payroll">
          <Card>
            <CardHeader><CardTitle>Payroll Run</CardTitle><CardDescription>Pre-checks, exceptions, approvals</CardDescription></CardHeader>
            <CardContent className="space-y-3">
              <div className="grid md:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-xs text-slate-500">Pre-checks</div><div className="font-medium">Pass (12/12)</div></div>
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-xs text-slate-500">Exceptions</div><div className="font-medium">2 items</div></div>
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-xs text-slate-500">Approvals</div><div className="font-medium">Pending CFO</div></div>
              </div>
              <Button className="gap-2"><PlayCircle className="h-4 w-4"/>Process Payroll</Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="ap">
          <Card>
            <CardHeader><CardTitle>AP / Vendor Management</CardTitle><CardDescription>3-way match & auto-coding</CardDescription></CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-2 items-end">
                <div className="flex-1"><Label>Vendor</Label><Input placeholder="Search vendor…"/></div>
                <div><Label>Threshold ($)</Label><Input type="number" defaultValue={5000}/></div>
                <Button variant="secondary" className="gap-2"><Filter className="h-4 w-4"/>Filter</Button>
              </div>
              <Table>
                <TableHeader><TableRow><TableHead>Vendor</TableHead><TableHead>Invoice</TableHead><TableHead>Status</TableHead><TableHead>Match</TableHead></TableRow></TableHeader>
                <TableBody>
                  <TableRow><TableCell>Beta Semicon</TableCell><TableCell>INV-2041</TableCell><TableCell><Badge variant="secondary">Pending</Badge></TableCell><TableCell>2/3</TableCell></TableRow>
                  <TableRow><TableCell>Alpha Components</TableCell><TableCell>INV-2039</TableCell><TableCell><Badge>Approved</Badge></TableCell><TableCell>3/3</TableCell></TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="ar">
          <Card>
            <CardHeader><CardTitle>AR / Invoices</CardTitle><CardDescription>Dunning, reminders, promise-to-pay</CardDescription></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Customer</TableHead><TableHead>Invoice</TableHead><TableHead>Due</TableHead><TableHead>Bucket</TableHead><TableHead>Action</TableHead></TableRow></TableHeader>
                <TableBody>
                  <TableRow><TableCell>Greenko</TableCell><TableCell>INV-8881</TableCell><TableCell>$24,000</TableCell><TableCell>31-45</TableCell><TableCell><Button size="sm" variant="secondary">Send Reminder</Button></TableCell></TableRow>
                  <TableRow><TableCell>Virchows</TableCell><TableCell>INV-8876</TableCell><TableCell>$11,400</TableCell><TableCell>0-15</TableCell><TableCell><Button size="sm">Log PTP</Button></TableCell></TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ====== Procurement AI Area ======
export function ProcurementAI() {
  const { procurementKPIs, suppliers } = useMock();
  const [rfpText, setRfpText] = useState("");

  return (
    <div className="space-y-6">
      <KPIGrid items={procurementKPIs} />

      <Tabs defaultValue="rfp" className="w-full">
        <TabsList className="flex flex-wrap">
          <TabsTrigger value="rfp">RFP Drafting</TabsTrigger>
          <TabsTrigger value="risk">Supplier Risk</TabsTrigger>
          <TabsTrigger value="evaluation">Tech & Commercial Evaluation</TabsTrigger>
          <TabsTrigger value="contracts">Contract Lifecycle</TabsTrigger>
        </TabsList>
        <TabsContent value="rfp">
          <Card>
            <CardHeader><CardTitle>Intelligent RFP Drafting</CardTitle><CardDescription>Prompt-driven sections & templates</CardDescription></CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Prompt</Label>
                <Textarea placeholder="Draft an RFP for a cloud-based parking management system with ANPR and SAP integration." />
                <div className="grid grid-cols-2 gap-2">
                  <Button className="gap-2"><Bot className="h-4 w-4"/>Generate</Button>
                  <Button variant="secondary" className="gap-2"><Download className="h-4 w-4"/>Export DOCX</Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label>AI Draft (Editable)</Label>
                <Textarea value={rfpText} onChange={e=>setRfpText(e.target.value)} rows={12} placeholder="1. Introduction\n2. Scope\n3. Functional Requirements\n4. Technical Requirements\n5. SLAs\n6. Evaluation Criteria\n7. Commercials" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="risk">
          <Card>
            <CardHeader><CardTitle>Supplier Risk Dashboard</CardTitle><CardDescription>ESG, delivery, financial risk</CardDescription></CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-2 items-end">
                <div className="flex-1"><Label>Search</Label><Input placeholder="Search supplier…" /></div>
                <div><Label>Category</Label>
                  <Select defaultValue="all"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="Mechanical">Mechanical</SelectItem>
                    <SelectItem value="Electronics">Electronics</SelectItem>
                    <SelectItem value="Packaging">Packaging</SelectItem>
                  </SelectContent></Select>
                </div>
                <Button variant="secondary" className="gap-2"><Filter className="h-4 w-4"/>Filter</Button>
              </div>
              <Table>
                <TableHeader><TableRow><TableHead>Supplier</TableHead><TableHead>Category</TableHead><TableHead>Risk</TableHead><TableHead>Score</TableHead></TableRow></TableHeader>
                <TableBody>
                  {suppliers.map((s, i)=> (
                    <TableRow key={i}><TableCell>{s.name}</TableCell><TableCell>{s.category}</TableCell><TableCell><Badge variant={s.risk==="High"?"destructive": s.risk==="Medium"?"secondary":"default"}>{s.risk}</Badge></TableCell><TableCell>{s.score}</TableCell></TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="evaluation">
          <Card>
            <CardHeader><CardTitle>Evaluation Matrix</CardTitle><CardDescription>Technical + Commercial weighting</CardDescription></CardHeader>
            <CardContent className="space-y-3">
              <div className="grid md:grid-cols-4 gap-3">
                <div><Label>Tech Weight %</Label><Input type="number" defaultValue={60} /></div>
                <div><Label>Commercial Weight %</Label><Input type="number" defaultValue={40} /></div>
                <div><Label>Min Score</Label><Input type="number" defaultValue={70} /></div>
                <div className="flex items-end"><Button className="w-full">Recalculate</Button></div>
              </div>
              <Table>
                <TableHeader><TableRow><TableHead>Supplier</TableHead><TableHead>Tech</TableHead><TableHead>Commercial</TableHead><TableHead>Total</TableHead></TableRow></TableHeader>
                <TableBody>
                  <TableRow><TableCell>Alpha Components</TableCell><TableCell>84</TableCell><TableCell>78</TableCell><TableCell>81.6</TableCell></TableRow>
                  <TableRow><TableCell>Beta Semicon</TableCell><TableCell>72</TableCell><TableCell>85</TableCell><TableCell>77.4</TableCell></TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="contracts">
          <Card>
            <CardHeader><CardTitle>Contract Lifecycle Intelligence</CardTitle><CardDescription>Key dates, obligations, alerts</CardDescription></CardHeader>
            <CardContent className="space-y-3">
              <div className="grid md:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-xs text-slate-500">Upcoming Renewal</div><div className="font-medium">Alpha Components – 45 days</div></div>
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-xs text-slate-500">Auto-Renew</div><div className="font-medium">Enabled</div></div>
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-xs text-slate-500">Penalty Clauses</div><div className="font-medium">3 flagged</div></div>
              </div>
              <Button variant="secondary" className="gap-2"><Upload className="h-4 w-4"/>Ingest Contract (PDF)</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ====== Governance, Risk & Compliance (GRC) ======
export function GRC()  {
  const kpis = [
    { label: "Standards In Scope", value: "ISO 27001/27017/27701", icon: ShieldCheck },
    { label: "Controls Passed", value: "112/114", icon: CheckCircle2 },
    { label: "Open Findings", value: 3, icon: AlertTriangle },
    { label: "Next Audit", value: "Nov 15", icon: Clock4 },
  ];

  return (
    <div className="space-y-6">
      <KPIGrid items={kpis} />

      <Tabs defaultValue="scope" className="w-full">
        <TabsList className="flex flex-wrap">
          <TabsTrigger value="scope">Standards & Scope</TabsTrigger>
          <TabsTrigger value="raci">RACI & Responsibility</TabsTrigger>
          <TabsTrigger value="calendar">Audit Calendar</TabsTrigger>
          <TabsTrigger value="evidence">Evidence Vault</TabsTrigger>
          <TabsTrigger value="policies">Policies</TabsTrigger>
          <TabsTrigger value="risks">Risk Register</TabsTrigger>
          <TabsTrigger value="logs">Audit Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="scope">
          <Card>
            <CardHeader>
              <CardTitle>Standards & Engagement Mode</CardTitle>
              <CardDescription>End-to-end compliance ownership per client request</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="space-y-2">
                <Label>Standards in Scope</Label>
                <div className="space-y-2">
                  <div className="flex items-center justify-between"><span>ISO 27001 (ISMS)</span><Badge>Included</Badge></div>
                  <div className="flex items-center justify-between"><span>ISO 27017 (Cloud Security)</span><Badge>Included</Badge></div>
                  <div className="flex items-center justify-between"><span>ISO 27701 (Privacy)</span><Badge>Included</Badge></div>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Responsibility Mode</Label>
                <div className="p-3 border rounded-xl bg-slate-50">
                  <div className="flex items-center justify-between mb-2"><span>Implementation Only</span><Switch /></div>
                  <div className="flex items-center justify-between"><span>End-to-End (Managed Compliance)</span><Switch defaultChecked /></div>
                  <p className="text-xs text-slate-500 mt-2">Innodatatics assumes audit preparation, evidence orchestration, and control testing accountability.</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Data Residency & DLP</Label>
                <div className="p-3 border rounded-xl bg-slate-50">
                  <div className="flex items-center justify-between"><span>Residency</span><Badge>UAE North/Central</Badge></div>
                  <div className="flex items-center justify-between mt-2"><span>Purview DLP</span><Badge>Enabled</Badge></div>
                  <div className="flex items-center justify-between mt-2"><span>Key Vault</span><Badge>Rotating</Badge></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="raci">
          <Card>
            <CardHeader>
              <CardTitle>RACI – Responsibilities & Ownership</CardTitle>
              <CardDescription>Who is Responsible, Accountable, Consulted, Informed</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Area</TableHead>
                    <TableHead>Innodatatics</TableHead>
                    <TableHead>Client</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow><TableCell>Implementation (Build/Integrations)</TableCell><TableCell>R/A</TableCell><TableCell>C/I</TableCell></TableRow>
                  <TableRow><TableCell>Security Ops (Keys, Patching, Monitoring)</TableCell><TableCell>R/A</TableCell><TableCell>C/I</TableCell></TableRow>
                  <TableRow><TableCell>Compliance & Audit Readiness</TableCell><TableCell>R/A</TableCell><TableCell>C/I</TableCell></TableRow>
                  <TableRow><TableCell>Data Residency & DLP Policies</TableCell><TableCell>R</TableCell><TableCell>A</TableCell></TableRow>
                  <TableRow><TableCell>Business Process Ownership</TableCell><TableCell>C/I</TableCell><TableCell>R/A</TableCell></TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar">
          <Card>
            <CardHeader><CardTitle>Audit Calendar</CardTitle><CardDescription>Internal control tests, external audits, surveillance</CardDescription></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Event</TableHead><TableHead>Owner</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                <TableBody>
                  <TableRow><TableCell>Oct 10</TableCell><TableCell>Internal ISMS Control Testing</TableCell><TableCell>DevSecOps</TableCell><TableCell><Badge>Scheduled</Badge></TableCell></TableRow>
                  <TableRow><TableCell>Nov 15</TableCell><TableCell>External ISO 27001 Surveillance</TableCell><TableCell>CISO</TableCell><TableCell><Badge variant="secondary">Planned</Badge></TableCell></TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="evidence">
          <Card>
            <CardHeader><CardTitle>Evidence Vault</CardTitle><CardDescription>Policies, logs, screenshots, exports</CardDescription></CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-2 items-end">
                <div className="flex-1"><Label>Upload Evidence</Label><Input type="file"/></div>
                <Button variant="secondary" className="gap-2"><Upload className="h-4 w-4"/>Add</Button>
              </div>
              <Table>
                <TableHeader><TableRow><TableHead>Artifact</TableHead><TableHead>Control</TableHead><TableHead>Owner</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                <TableBody>
                  <TableRow><TableCell>Key Vault Rotation Report</TableCell><TableCell>A.9 Access Control</TableCell><TableCell>DevSecOps</TableCell><TableCell><Badge>Verified</Badge></TableCell></TableRow>
                  <TableRow><TableCell>Purview DLP Policy Export</TableCell><TableCell>A.18 Compliance</TableCell><TableCell>Security</TableCell><TableCell><Badge variant="secondary">Pending</Badge></TableCell></TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="policies">
          <Card>
            <CardHeader><CardTitle>Policies</CardTitle><CardDescription>ISMS set – access, backup, incident, vendor mgmt</CardDescription></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Policy</TableHead><TableHead>Version</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                <TableBody>
                  <TableRow><TableCell>Access Control Policy</TableCell><TableCell>v1.2</TableCell><TableCell><Badge>Published</Badge></TableCell></TableRow>
                  <TableRow><TableCell>Incident Response Plan</TableCell><TableCell>v1.0</TableCell><TableCell><Badge variant="secondary">Draft</Badge></TableCell></TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risks">
          <Card>
            <CardHeader><CardTitle>Risk Register</CardTitle><CardDescription>Identify, assess, treat</CardDescription></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Risk</TableHead><TableHead>Impact</TableHead><TableHead>Likelihood</TableHead><TableHead>Owner</TableHead><TableHead>Treatment</TableHead></TableRow></TableHeader>
                <TableBody>
                  <TableRow><TableCell>PII leakage via chat transcripts</TableCell><TableCell>High</TableCell><TableCell>Medium</TableCell><TableCell>Security</TableCell><TableCell>Masking & DLP</TableCell></TableRow>
                  <TableRow><TableCell>Vendor outage (WhatsApp API)</TableCell><TableCell>Medium</TableCell><TableCell>Low</TableCell><TableCell>Ops</TableCell><TableCell>DR & Failover</TableCell></TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs">
          <Card>
            <CardHeader><CardTitle>Audit Logs</CardTitle><CardDescription>Key events across apps and infra</CardDescription></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Timestamp</TableHead><TableHead>Event</TableHead><TableHead>User</TableHead><TableHead>Outcome</TableHead></TableRow></TableHeader>
                <TableBody>
                  <TableRow><TableCell>2025-09-10 14:21</TableCell><TableCell>Admin login</TableCell><TableCell>jane@innodatatics.com</TableCell><TableCell>Success</TableCell></TableRow>
                  <TableRow><TableCell>2025-09-10 15:02</TableCell><TableCell>Policy updated – Access Control</TableCell><TableCell>ciso@client.com</TableCell><TableCell>Approved</TableCell></TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ====== Admin / Settings ======
export function AdminSettings() {
  return (
    <div className="grid lg:grid-cols-3 gap-4">
      <Card>
        <CardHeader><CardTitle>Channels</CardTitle><CardDescription>Enable/disable endpoints</CardDescription></CardHeader>
        <CardContent className="space-y-3 text-sm">
          {[
            {label:"WhatsApp Business API", icon: MessagesSquare},
            {label:"Voice (SIP/PSTN)", icon: PhoneCall},
            {label:"Web Widget", icon: Globe},
            {label:"Kiosk", icon: Headphones},
          ].map((c,i)=> (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-2"><c.icon className="h-4 w-4"/>{c.label}</div>
              <Switch defaultChecked={i<3} />
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Security & Compliance</CardTitle><CardDescription>Keys, roles, data residency</CardDescription></CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex items-center justify-between"><span>Key Vault Rotation</span><Badge>Enabled</Badge></div>
          <div className="flex items-center justify-between"><span>Purview DLP</span><Badge variant="secondary">Standard</Badge></div>
          <div className="flex items-center justify-between"><span>Region</span><Badge>UAE North</Badge></div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Integrations</CardTitle><CardDescription>Azure, SAP, Oracle, Salesforce</CardDescription></CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex items-center justify-between"><span>Azure OpenAI</span><Badge>Connected</Badge></div>
          <div className="flex items-center justify-between"><span>Doc Intelligence</span><Badge>Connected</Badge></div>
          <div className="flex items-center justify-between"><span>Power BI / Fabric</span><Badge>Connected</Badge></div>
        </CardContent>
      </Card>
    </div>
  );
}
