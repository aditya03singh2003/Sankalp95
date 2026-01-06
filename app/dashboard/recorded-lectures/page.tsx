import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Filter, Search, FileVideo, Upload } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function RecordedLecturesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Recorded Lectures</h2>
          <p className="text-muted-foreground">Watch recorded lectures at your own pace</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search lectures..." className="pl-8" />
        </div>
        <div className="flex gap-2">
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Subject" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Subjects</SelectItem>
              <SelectItem value="mathematics">Mathematics</SelectItem>
              <SelectItem value="physics">Physics</SelectItem>
              <SelectItem value="chemistry">Chemistry</SelectItem>
              <SelectItem value="biology">Biology</SelectItem>
              <SelectItem value="english">English</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Lectures</TabsTrigger>
          <TabsTrigger value="mathematics">Mathematics</TabsTrigger>
          <TabsTrigger value="physics">Physics</TabsTrigger>
          <TabsTrigger value="chemistry">Chemistry</TabsTrigger>
          <TabsTrigger value="biology">Biology</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="space-y-4">
          <Card className="p-8 text-center">
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="rounded-full bg-muted p-6">
                <FileVideo className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold">No Recorded Lectures Available</h3>
              <p className="text-muted-foreground max-w-md">
                There are currently no recorded lectures available. Please check back later or contact your
                administrator for more information.
              </p>
              {/* Only show this button for admins or teachers */}
              <Button className="mt-4">
                <Upload className="mr-2 h-4 w-4" />
                Upload Lecture
              </Button>
            </div>
          </Card>
        </TabsContent>
        <TabsContent value="mathematics" className="space-y-4">
          <Card className="p-8 text-center">
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="rounded-full bg-muted p-6">
                <FileVideo className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold">No Mathematics Lectures Available</h3>
              <p className="text-muted-foreground max-w-md">
                There are currently no mathematics lectures available. Please check back later or contact your
                administrator for more information.
              </p>
            </div>
          </Card>
        </TabsContent>
        {/* Similar content for other tabs */}
      </Tabs>
    </div>
  )
}
