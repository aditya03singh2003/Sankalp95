import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const feeStructure = [
  { class: 'Class 1-5', fee: '₹1,000', subjects: 'All Subjects', boards: 'ICSE, CBSE, UP Board' },
  { class: 'Class 6-8', fee: '₹1,500', subjects: 'All Subjects', boards: 'ICSE, CBSE, UP Board' },
  { class: 'Class 9-10', fee: '₹2,000', subjects: 'All Subjects', boards: 'ICSE, CBSE, UP Board' },
  { class: 'Class 11-12 (PCM)', fee: '₹3,000', subjects: 'Physics, Chemistry, Mathematics', boards: 'ICSE, CBSE, UP Board' },
  { class: 'Class 11-12 (PCB)', fee: '₹3,000', subjects: 'Physics, Chemistry, Biology', boards: 'ICSE, CBSE, UP Board' },
]

export default function FeeDetailsPage() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-sankalp-50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Fee Structure</h1>
          <p className="max-w-[900px] text-muted-foreground md:text-xl">
            Affordable education for all classes and boards
          </p>
        </div>

        <Card className="mx-auto max-w-4xl">
          <CardHeader>
            <CardTitle>Monthly Fee Structure</CardTitle>
            <CardDescription>Fees for different classes at Sankalp95 Coaching</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableCaption>Monthly fees for academic year 2023-24</TableCaption>
              <TableHeader>
                <TableRow className="bg-sankalp-100">
                  <TableHead className="font-bold">Class</TableHead>
                  <TableHead className="font-bold">Monthly Fee</TableHead>
                  <TableHead className="font-bold">Subjects</TableHead>
                  <TableHead className="font-bold">Boards</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {feeStructure.map((item, index) => (
                  <TableRow key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-sankalp-50'}>
                    <TableCell className="font-medium">{item.class}</TableCell>
                    <TableCell>{item.fee}</TableCell>
                    <TableCell>{item.subjects}</TableCell>
                    <TableCell>{item.boards}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="text-center mt-12">
          <Link href="/contact">
            <Button className="bg-sankalp-600 hover:bg-sankalp-700">Contact Us</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
