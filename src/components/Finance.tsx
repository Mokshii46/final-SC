import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Progress } from "./ui/progress";
import { DollarSign, TrendingUp, TrendingDown, Plus, Download, CreditCard, Receipt, PieChart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { toast } from "sonner@2.0.3";
import { getTransactions, createTransaction } from "../utils/database";

interface Transaction {
  id: number;
  type: "income" | "expense";
  description: string;
  amount: number;
  date: string;
  status: "completed" | "pending";
  category: string;
}

const initialTransactions: Transaction[] = [
  {
    id: 1,
    type: "income",
    description: "Premium Membership - Sarah Chen",
    amount: 100,
    date: "2024-11-02",
    status: "completed",
    category: "membership",
  },
  {
    id: 2,
    type: "expense",
    description: "Catering - Annual Gala",
    amount: 2500,
    date: "2024-11-01",
    status: "completed",
    category: "events",
  },
  {
    id: 3,
    type: "income",
    description: "Wine Tasting Event Tickets",
    amount: 1300,
    date: "2024-10-30",
    status: "completed",
    category: "events",
  },
  {
    id: 4,
    type: "expense",
    description: "Facility Maintenance",
    amount: 850,
    date: "2024-10-28",
    status: "pending",
    category: "operations",
  },
  {
    id: 5,
    type: "income",
    description: "Standard Membership - Multiple",
    amount: 750,
    date: "2024-10-25",
    status: "completed",
    category: "membership",
  },
];

export function Finance() {
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [transactionType, setTransactionType] = useState("");
  const [transactionDesc, setTransactionDesc] = useState("");
  const [transactionAmount, setTransactionAmount] = useState("");
  const [transactionCategory, setTransactionCategory] = useState("");
  
  // Load transactions from database on mount
  useEffect(() => {
    loadTransactions();
  }, []);
  
  const loadTransactions = async () => {
    try {
      setLoading(true);
      const data = await getTransactions();
      // If no transactions in database, seed with initial data
      if (!data || data.length === 0) {
        for (const txn of initialTransactions) {
          await createTransaction(txn);
        }
        const newData = await getTransactions();
        setTransactions(newData || []);
      } else {
        setTransactions(data);
      }
    } catch (error) {
      console.error("Error loading transactions:", error);
      toast.error("Failed to load transactions");
      setTransactions(initialTransactions);
    } finally {
      setLoading(false);
    }
  };
  
  const handleAddTransaction = async () => {
    if (!transactionType || !transactionDesc || !transactionAmount || !transactionCategory) {
      toast.error("Please fill in all fields");
      return;
    }
    
    try {
      const newTransaction: Transaction = {
        id: Date.now(),
        type: transactionType as "income" | "expense",
        description: transactionDesc,
        amount: parseFloat(transactionAmount),
        date: new Date().toISOString().split('T')[0],
        status: "completed",
        category: transactionCategory,
      };
      
      await createTransaction(newTransaction);
      
      // Refresh transactions from database
      await loadTransactions();
      
      toast.success(`Transaction added: ${transactionType === "income" ? "+" : "-"}$${transactionAmount}`);
      
      // Reset form
      setTransactionType("");
      setTransactionDesc("");
      setTransactionAmount("");
      setTransactionCategory("");
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error adding transaction:", error);
      toast.error("Failed to add transaction");
    }
  };
  
  const handleExport = () => {
    toast.success("Exporting transactions to CSV...");
  };
  
  const handlePayBill = (billName: string) => {
    toast.success(`Payment processed for ${billName}`);
  };

  // Calculate financial summary from transactions
  const calculateFinancialSummary = () => {
    const totalRevenue = transactions
      .filter(t => t.type === "income" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpenses = transactions
      .filter(t => t.type === "expense" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0);
    
    const netProfit = totalRevenue - totalExpenses;
    
    const membershipFees = transactions
      .filter(t => t.type === "income" && t.category === "membership" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0);
    
    const eventRevenue = transactions
      .filter(t => t.type === "income" && t.category === "events" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0);
    
    const pendingPayments = transactions
      .filter(t => t.status === "pending")
      .reduce((sum, t) => sum + t.amount, 0);
    
    return {
      totalRevenue,
      totalExpenses,
      netProfit,
      membershipFees,
      eventRevenue,
      pendingPayments,
    };
  };

  const financeSummary = calculateFinancialSummary();

  const financeStats = [
    { 
      label: "Total Revenue", 
      value: `$${(financeSummary.totalRevenue / 1000).toFixed(1)}K`, 
      color: "from-emerald-500 to-green-600", 
      change: "+12%" 
    },
    { 
      label: "Net Profit", 
      value: `$${(financeSummary.netProfit / 1000).toFixed(1)}K`, 
      color: "from-amber-500 to-orange-600", 
      change: "+8%" 
    },
    { 
      label: "Expenses", 
      value: `$${(financeSummary.totalExpenses / 1000).toFixed(1)}K`, 
      color: "from-rose-500 to-red-600", 
      change: "-3%" 
    },
    { 
      label: "Pending", 
      value: `$${(financeSummary.pendingPayments / 1000).toFixed(1)}K`, 
      color: "from-indigo-500 to-purple-600", 
      change: "+5%" 
    }
  ];

  // Calculate revenue breakdown percentages
  const calculateRevenueStreams = () => {
    const membershipRevenue = transactions
      .filter(t => t.type === "income" && t.category === "membership" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0);
    
    const eventsRevenue = transactions
      .filter(t => t.type === "income" && t.category === "events" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0);
    
    const operationsRevenue = transactions
      .filter(t => t.type === "income" && t.category === "operations" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0);
    
    const marketingRevenue = transactions
      .filter(t => t.type === "income" && t.category === "marketing" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0);
    
    const total = financeSummary.totalRevenue || 1; // Prevent division by zero
    
    return [
      { 
        name: "Membership Fees", 
        amount: membershipRevenue, 
        percentage: (membershipRevenue / total) * 100, 
        color: "bg-blue-500" 
      },
      { 
        name: "Event Tickets", 
        amount: eventsRevenue, 
        percentage: (eventsRevenue / total) * 100, 
        color: "bg-green-500" 
      },
      { 
        name: "Operations", 
        amount: operationsRevenue, 
        percentage: (operationsRevenue / total) * 100, 
        color: "bg-orange-500" 
      },
      { 
        name: "Marketing", 
        amount: marketingRevenue, 
        percentage: (marketingRevenue / total) * 100, 
        color: "bg-purple-500" 
      },
    ].filter(stream => stream.amount > 0); // Only show streams with revenue
  };

  const revenueStreams = calculateRevenueStreams();

  const upcomingBills = [
    { name: "Utilities", amount: 1200, dueDate: "2024-11-15", status: "pending" },
    { name: "Insurance Premium", amount: 2800, dueDate: "2024-11-20", status: "pending" },
    { name: "Staff Salaries", amount: 15000, dueDate: "2024-11-30", status: "scheduled" },
    { name: "Equipment Lease", amount: 900, dueDate: "2024-12-01", status: "scheduled" },
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "membership":
        return <CreditCard className="h-4 w-4" />;
      case "events":
        return <Receipt className="h-4 w-4" />;
      default:
        return <DollarSign className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
            Finance
          </h1>
          <p className="text-muted-foreground">
            Track revenue, expenses, and financial performance
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[140px] border-amber-200 hover:border-amber-300">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0">
                <Plus className="h-4 w-4 mr-2" />
                Add Transaction
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Transaction</DialogTitle>
                <DialogDescription>
                  Record a new income or expense transaction.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="type" className="text-right">
                    Type
                  </Label>
                  <Select value={transactionType} onValueChange={setTransactionType}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="income">Income</SelectItem>
                      <SelectItem value="expense">Expense</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Description
                  </Label>
                  <Input
                    id="description"
                    placeholder="Transaction description"
                    className="col-span-3"
                    value={transactionDesc}
                    onChange={(e) => setTransactionDesc(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="amount" className="text-right">
                    Amount
                  </Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    className="col-span-3"
                    value={transactionAmount}
                    onChange={(e) => setTransactionAmount(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="category" className="text-right">
                    Category
                  </Label>
                  <Select value={transactionCategory} onValueChange={setTransactionCategory}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="membership">Membership</SelectItem>
                      <SelectItem value="events">Events</SelectItem>
                      <SelectItem value="operations">Operations</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAddTransaction}>Add Transaction</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {financeStats.map((stat, index) => (
          <Card key={stat.label} className="border-0 shadow-lg overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold">{stat.value}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      stat.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${financeSummary.totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.5%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Expenses</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${financeSummary.totalExpenses.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600">+3.2%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Net Profit</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${financeSummary.netProfit.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+18.7%</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Financial Charts and Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Revenue Breakdown
            </CardTitle>
            <CardDescription>Revenue sources for this month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {revenueStreams.map((stream, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{stream.name}</span>
                  <span className="text-sm font-medium">${stream.amount.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={stream.percentage} className="flex-1" />
                  <span className="text-xs text-muted-foreground w-12">
                    {stream.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Financial Visual */}
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Financial Performance</CardTitle>
            <CardDescription>Revenue and expense trends</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="relative h-48 bg-gradient-to-br from-green-50 to-blue-50">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758518728641-8668e601cce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjByZXBvcnRzJTIwY2hhcnRzJTIwZ3JhcGhzfGVufDF8fHx8MTc1OTQ5NTM2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Financial charts and graphs"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-sm">Monthly Growth</p>
                <p className="text-2xl font-bold">+18.7%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="transactions" className="space-y-4">
        <TabsList>
          <TabsTrigger value="transactions">Recent Transactions</TabsTrigger>
          <TabsTrigger value="bills">Upcoming Bills</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Recent Transactions</CardTitle>
                  <CardDescription>Latest financial activities</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={handleExport}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getCategoryIcon(transaction.category)}
                          <span>{transaction.description}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{transaction.category}</Badge>
                      </TableCell>
                      <TableCell>{transaction.date}</TableCell>
                      <TableCell>
                        <span className={transaction.type === "income" ? "text-green-600" : "text-red-600"}>
                          {transaction.type === "income" ? "+" : "-"}${transaction.amount}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={transaction.status === "completed" ? "default" : "secondary"}>
                          {transaction.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bills">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Bills & Payments</CardTitle>
              <CardDescription>Scheduled payments and due dates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingBills.map((bill, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="space-y-1">
                    <h4>{bill.name}</h4>
                    <p className="text-sm text-muted-foreground">Due: {bill.dueDate}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-medium">${bill.amount.toLocaleString()}</span>
                    <Badge variant={bill.status === "pending" ? "destructive" : "secondary"}>
                      {bill.status}
                    </Badge>
                    <Button size="sm" variant="outline" onClick={() => handlePayBill(bill.name)}>
                      Pay Now
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}