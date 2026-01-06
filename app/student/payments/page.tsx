'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CreditCard, CheckCircle, Clock, IndianRupee, Download, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PaymentRecord {
  _id: string
  amount: number
  month: string
  year: number
  status: 'paid' | 'pending'
  paymentDate: string | null
  paymentMethod: string | null
}

interface PaymentStats {
  totalPaid: number
  totalPending: number
  paidCount: number
  pendingCount: number
}

export default function StudentPaymentsPage() {
  const [payments, setPayments] = useState<PaymentRecord[]>([])
  const [stats, setStats] = useState<PaymentStats>({ totalPaid: 0, totalPending: 0, paidCount: 0, pendingCount: 0 })
  const [feeStatus, setFeeStatus] = useState<string>('unpaid')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPayments()
  }, [])

  const fetchPayments = async () => {
    try {
      const res = await fetch('/api/student/payments')
      const data = await res.json()
      
      if (data.success) {
        setPayments(data.payments)
        setStats(data.stats)
        setFeeStatus(data.feeStatus)
      }
    } catch (error) {
      console.error('Error fetching payments:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Fee Status Banner */}
      <div className={cn(
        "rounded-xl p-4 sm:p-6 text-white",
        feeStatus === 'paid' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
        feeStatus === 'partial' ? 'bg-gradient-to-r from-amber-500 to-orange-500' :
        'bg-gradient-to-r from-red-500 to-rose-500'
      )}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">Fee Status: {feeStatus.charAt(0).toUpperCase() + feeStatus.slice(1)}</h2>
            <p className="text-white/90 mt-1">
              {feeStatus === 'paid' ? 'All fees are cleared. Thank you!' :
               feeStatus === 'partial' ? 'Some payments are pending.' :
               'Please clear your pending dues.'}
            </p>
          </div>
          {feeStatus !== 'paid' && (
            <Button className="bg-white text-gray-900 hover:bg-white/90">
              <CreditCard className="mr-2 h-4 w-4" />
              Pay Now
            </Button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-xl font-bold text-green-600">{formatCurrency(stats.totalPaid)}</p>
                <p className="text-sm text-muted-foreground">Total Paid</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <p className="text-xl font-bold text-red-600">{formatCurrency(stats.totalPending)}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-xl font-bold">{stats.paidCount}</p>
                <p className="text-sm text-muted-foreground">Months Paid</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <IndianRupee className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <p className="text-xl font-bold">{stats.pendingCount}</p>
                <p className="text-sm text-muted-foreground">Months Due</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
          <CardDescription>Your monthly fee payment records</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="space-y-3">
              {payments.map((payment) => (
                <div
                  key={payment._id}
                  className={cn(
                    "flex items-center justify-between p-4 rounded-lg border",
                    payment.status === 'pending' && 'border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-900'
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "h-12 w-12 rounded-lg flex items-center justify-center",
                      payment.status === 'paid' ? 'bg-green-500/10' : 'bg-red-500/10'
                    )}>
                      {payment.status === 'paid' ? (
                        <CheckCircle className="h-6 w-6 text-green-500" />
                      ) : (
                        <Clock className="h-6 w-6 text-red-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{payment.month} {payment.year}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={payment.status === 'paid' ? 'default' : 'destructive'}>
                          {payment.status === 'paid' ? 'Paid' : 'Pending'}
                        </Badge>
                        {payment.paymentMethod && (
                          <span className="text-xs text-muted-foreground capitalize">
                            via {payment.paymentMethod}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">{formatCurrency(payment.amount)}</p>
                    {payment.paymentDate && (
                      <p className="text-xs text-muted-foreground">
                        {new Date(payment.paymentDate).toLocaleDateString()}
                      </p>
                    )}
                    {payment.status === 'paid' && (
                      <Button variant="ghost" size="sm" className="mt-1">
                        <Download className="h-4 w-4 mr-1" />
                        Receipt
                      </Button>
                    )}
                    {payment.status === 'pending' && (
                      <Button size="sm" className="mt-1">
                        Pay Now
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
