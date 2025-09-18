import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Loader2, Sparkles, Brain, MessageSquare, User, Github } from 'lucide-react'
import './App.css'

function App() {
  const [prompt, setPrompt] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!prompt.trim()) return

    setLoading(true)
    setResponse('')

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      })

      if (!res.ok) {
        throw new Error('فشل في الحصول على الاستجابة')
      }

      const data = await res.json()
      setResponse(data.response)
    } catch (error) {
      setResponse('حدث خطأ: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  ZME AI
                </h1>
                <p className="text-sm text-gray-600">موقع الذكاء الاصطناعي</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              <Sparkles className="h-3 w-3 mr-1" />
              متاح 24/7
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              مرحباً بك في عالم الذكاء الاصطناعي
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              اطرح أي سؤال واحصل على إجابات ذكية ومفيدة باستخدام تقنية Gemini AI
            </p>
          </div>

          {/* Chat Interface */}
          <Card className="mb-8 shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                محادثة مع الذكاء الاصطناعي
              </CardTitle>
              <CardDescription>
                اكتب سؤالك أو طلبك وسيقوم الذكاء الاصطناعي بالإجابة عليه
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Textarea
                  placeholder="اكتب سؤالك هنا... مثال: اشرح لي كيف يعمل الذكاء الاصطناعي"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[100px] resize-none"
                  disabled={loading}
                />
                <Button 
                  type="submit" 
                  disabled={loading || !prompt.trim()}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      جاري التفكير...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      اسأل الذكاء الاصطناعي
                    </>
                  )}
                </Button>
              </form>

              {/* Response */}
              {response && (
                <Card className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Brain className="h-5 w-5 text-blue-600" />
                      إجابة الذكاء الاصطناعي
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm max-w-none">
                      <p className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                        {response}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center bg-white/70 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="bg-blue-100 p-3 rounded-full w-fit mx-auto mb-4">
                  <Brain className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">ذكاء متقدم</h3>
                <p className="text-sm text-gray-600">
                  يستخدم أحدث تقنيات الذكاء الاصطناعي من Google Gemini
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-white/70 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="bg-purple-100 p-3 rounded-full w-fit mx-auto mb-4">
                  <MessageSquare className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">محادثة طبيعية</h3>
                <p className="text-sm text-gray-600">
                  تفاعل طبيعي وسهل باللغة العربية
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-white/70 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="bg-green-100 p-3 rounded-full w-fit mx-auto mb-4">
                  <Sparkles className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">متاح دائماً</h3>
                <p className="text-sm text-gray-600">
                  خدمة متاحة 24 ساعة طوال أيام الأسبوع
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <User className="h-5 w-5 text-gray-600" />
              <span className="text-gray-700 font-medium">
                مطور من خلال زياد مجدي الشناوي
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              © 2024 ZME AI. جميع الحقوق محفوظة.
            </p>
            <div className="flex justify-center gap-4">
              <Badge variant="outline" className="bg-white/50">
                Powered by Gemini AI
              </Badge>
              <Badge variant="outline" className="bg-white/50">
                Made with ❤️
              </Badge>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

