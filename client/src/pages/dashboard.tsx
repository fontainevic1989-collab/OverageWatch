import { useState } from "react";
import Layout from "@/components/layout";
import { MOCK_OVERAGES, OverageRecord } from "@/lib/mockData";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  ArrowUpDown, 
  DollarSign, 
  FileSearch, 
  Filter, 
  MapPin, 
  TrendingUp,
  Download,
  RefreshCw,
  Search
} from "lucide-react";
import { format } from "date-fns";

export default function Dashboard() {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [countyFilter, setCountyFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Filter and Sort Data
  const filteredData = MOCK_OVERAGES.filter((record) => {
    const matchesCounty = countyFilter === "all" || record.county === countyFilter;
    const matchesSearch = 
      record.originalOwner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.propertyAddress.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCounty && matchesSearch;
  }).sort((a, b) => {
    return sortOrder === "desc" 
      ? b.estimatedOverage - a.estimatedOverage 
      : a.estimatedOverage - b.estimatedOverage;
  });

  const totalPotentialValue = filteredData.reduce((sum, record) => sum + record.estimatedOverage, 0);
  const highProbValue = filteredData
    .filter(r => r.probability === "High")
    .reduce((sum, record) => sum + record.estimatedOverage, 0);

  const uniqueCounties = Array.from(new Set(MOCK_OVERAGES.map(r => r.county)));

  return (
    <Layout>
      <div className="flex flex-col gap-6">
        
        {/* Top Stats Row */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-card border-l-4 border-l-primary shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Potential Overage
              </CardTitle>
              <DollarSign className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono tracking-tight">
                ${totalPotentialValue.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Across {filteredData.length} identified cases
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-card shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                High Probability Value
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono tracking-tight">
                ${highProbValue.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                {filteredData.filter(r => r.probability === "High").length} cases marked as High Prob
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-card shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Avg. Overage / Case
              </CardTitle>
              <FileSearch className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono tracking-tight">
                ${Math.round(totalPotentialValue / (filteredData.length || 1)).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Counties
              </CardTitle>
              <MapPin className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono tracking-tight">
                {uniqueCounties.length}
              </div>
              <p className="text-xs text-muted-foreground">
                Tracking 12 total counties
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area */}
        <Card className="shadow-sm border-sidebar-border">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-xl">Unclaimed Overage Funds</CardTitle>
                <CardDescription>
                  Foreclosure cases with surplus funds, sorted by highest value.
                </CardDescription>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button variant="outline" size="sm">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Sync Data
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export CSV
                </Button>
              </div>
            </div>
            
            {/* Filters Toolbar */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 pt-4 border-t">
              <div className="w-full sm:w-auto min-w-[200px]">
                <Select value={countyFilter} onValueChange={setCountyFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select County" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Counties</SelectItem>
                    {uniqueCounties.map(c => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="relative w-full sm:w-auto flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Filter by Owner, Case #..." 
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-2 border rounded-md p-1 bg-muted/50">
                <Button 
                  variant={sortOrder === "desc" ? "secondary" : "ghost"} 
                  size="sm"
                  onClick={() => setSortOrder("desc")}
                  className="h-7 text-xs"
                >
                  Highest $$$
                </Button>
                <Button 
                  variant={sortOrder === "asc" ? "secondary" : "ghost"} 
                  size="sm"
                  onClick={() => setSortOrder("asc")}
                  className="h-7 text-xs"
                >
                  Lowest $$$
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    <TableHead className="w-[100px]">Case ID</TableHead>
                    <TableHead>County</TableHead>
                    <TableHead>Former Owner / Address</TableHead>
                    <TableHead className="w-[120px]">Sale Date</TableHead>
                    <TableHead className="text-right">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="-ml-3 h-8 data-[state=open]:bg-accent"
                        onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                      >
                        Overage Amount
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                      </Button>
                    </TableHead>
                    <TableHead className="w-[120px]">Status</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                        No records found matching your criteria.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredData.map((record) => (
                      <TableRow key={record.id} className="group cursor-pointer hover:bg-muted/30">
                        <TableCell className="font-mono text-xs font-medium text-muted-foreground">
                          {record.caseNumber}
                        </TableCell>
                        <TableCell className="font-medium">{record.county}</TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-medium text-foreground">{record.originalOwner}</span>
                            <span className="text-xs text-muted-foreground truncate max-w-[250px]">
                              {record.propertyAddress}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">
                          {record.saleDate}
                        </TableCell>
                        <TableCell className="text-right font-mono font-bold text-emerald-700 dark:text-emerald-400">
                          ${record.estimatedOverage.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant="outline" 
                            className={`
                              ${record.status === 'New' ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800' : ''}
                              ${record.status === 'Processing' ? 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-950/50 dark:text-yellow-300 dark:border-yellow-800' : ''}
                              ${record.status === 'Uncollectible' ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/50 dark:text-red-300 dark:border-red-800' : ''}
                            `}
                          >
                            {record.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 h-8 w-8">
                            <span className="sr-only">View Details</span>
                            <div className="h-4 w-4 text-muted-foreground">→</div>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
            <div className="flex items-center justify-between space-x-2 py-4">
              <div className="text-xs text-muted-foreground">
                Showing {filteredData.length} records
              </div>
              <div className="space-x-2">
                <Button variant="outline" size="sm" disabled>
                  Previous
                </Button>
                <Button variant="outline" size="sm" disabled>
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
