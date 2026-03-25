import React, { useState, useCallback } from "react";
import { 
  File as FileIcon, 
  Search, 
  Upload, 
  Download, 
  Folder, 
  MoreVertical, 
  Trash2, 
  Share2, 
  Info,
  Grid,
  List as ListIcon,
  ChevronRight,
  Plus
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import { ScrollArea } from "@/src/components/ui/ScrollArea";
import { Separator } from "@/src/components/ui/Separator";
import { Badge } from "@/src/components/ui/Badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/src/components/ui/DropdownMenu";
import { useDropzone } from "react-dropzone";
import { cn } from "@/src/lib/utils";
import { motion } from "motion/react";

const Files: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState("");
  
  const [files, setFiles] = useState([
    { id: '1', name: 'Vacation_Photos.zip', size: '45.2 MB', type: 'archive', date: '2024-03-20', owner: 'Pixel 8 Pro' },
    { id: '2', name: 'Project_Proposal.pdf', size: '2.5 MB', type: 'pdf', date: '2024-03-18', owner: 'MacBook Pro' },
    { id: '3', name: 'System_Log.txt', size: '15 KB', type: 'text', date: '2024-03-15', owner: 'Windows Desktop' },
    { id: '4', name: 'Meeting_Recording.mp4', size: '128.4 MB', type: 'video', date: '2024-03-12', owner: 'iPhone 15' },
    { id: '5', name: 'Design_Assets.fig', size: '12.8 MB', type: 'design', date: '2024-03-10', owner: 'iPad Air' },
    { id: '6', name: 'Budget_2024.xlsx', size: '1.2 MB', type: 'spreadsheet', date: '2024-03-05', owner: 'MacBook Pro' },
  ]);

  const onDrop = useCallback((acceptedFiles: any[]) => {
    console.log("Files dropped:", acceptedFiles);
    // Handle file upload logic here
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop } as any);

  const filteredFiles = files.filter(file => 
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Files</h1>
          <p className="text-muted-foreground">Access and manage files across all your connected devices.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <Folder className="w-4 h-4" /> New Folder
          </Button>
          <Button className="gap-2">
            <Upload className="w-4 h-4" /> Upload File
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar - Categories */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Categories</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <nav className="space-y-1 px-2 pb-4">
                {[
                  { icon: FileIcon, label: "All Files", count: 128 },
                  { icon: FileIcon, label: "Documents", count: 45 },
                  { icon: FileIcon, label: "Images", count: 62 },
                  { icon: FileIcon, label: "Videos", count: 12 },
                  { icon: FileIcon, label: "Archives", count: 9 },
                ].map((item) => (
                  <Button 
                    key={item.label} 
                    variant="ghost" 
                    className="w-full justify-between px-3 font-normal hover:bg-accent"
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </div>
                    <Badge variant="secondary" className="bg-muted text-muted-foreground">{item.count}</Badge>
                  </Button>
                ))}
              </nav>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Storage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Used Space</span>
                    <span className="font-medium">12.4 GB / 50 GB</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[25%]"></div>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full">Manage Storage</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main File Area */}
        <div className="lg:col-span-3 space-y-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search files..." 
                    className="pl-9"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-muted p-1 rounded-md">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className={cn("h-8 w-8", viewMode === 'grid' && "bg-background shadow-sm")}
                      onClick={() => setViewMode('grid')}
                    >
                      <Grid className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className={cn("h-8 w-8", viewMode === 'list' && "bg-background shadow-sm")}
                      onClick={() => setViewMode('list')}
                    >
                      <ListIcon className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dropzone */}
          <div 
            {...getRootProps()} 
            className={cn(
              "border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all duration-300",
              isDragActive ? "border-primary bg-primary/5 scale-[1.01]" : "border-muted-foreground/20 hover:border-primary/50 hover:bg-muted/30"
            )}
          >
            <input {...getInputProps()} />
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
              <Upload className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold">Drag & drop files here</h3>
            <p className="text-sm text-muted-foreground mt-1">Or click to browse from your computer</p>
          </div>

          {/* File List/Grid */}
          <div className="mt-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 px-2">
              <span>All Files</span>
              <ChevronRight className="w-4 h-4" />
              <span className="font-medium text-foreground">Documents</span>
            </div>

            {viewMode === 'grid' ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredFiles.map((file, i) => (
                  <motion.div
                    key={file.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card className="group cursor-pointer hover:border-primary transition-all">
                      <CardContent className="p-4 flex flex-col items-center text-center">
                        <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-colors">
                          <FileIcon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                        <p className="text-sm font-medium truncate w-full">{file.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">{file.size}</p>
                      </CardContent>
                      <Separator />
                      <div className="p-2 flex items-center justify-between">
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <Download className="w-3.5 h-3.5" />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-7 w-7">
                              <MoreVertical className="w-3.5 h-3.5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem><Share2 className="w-4 h-4 mr-2" /> Share</DropdownMenuItem>
                            <DropdownMenuItem><Info className="w-4 h-4 mr-2" /> Details</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive"><Trash2 className="w-4 h-4 mr-2" /> Delete</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <Card>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b bg-muted/50">
                      <tr>
                        <th className="text-left p-4 font-medium">Name</th>
                        <th className="text-left p-4 font-medium">Size</th>
                        <th className="text-left p-4 font-medium">Date</th>
                        <th className="text-left p-4 font-medium">Owner</th>
                        <th className="text-right p-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredFiles.map((file) => (
                        <tr key={file.id} className="border-b hover:bg-muted/30 transition-colors group">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <FileIcon className="w-4 h-4 text-muted-foreground" />
                              <span className="font-medium">{file.name}</span>
                            </div>
                          </td>
                          <td className="p-4 text-muted-foreground">{file.size}</td>
                          <td className="p-4 text-muted-foreground">{file.date}</td>
                          <td className="p-4">
                            <Badge variant="outline">{file.owner}</Badge>
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Download className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Files;
