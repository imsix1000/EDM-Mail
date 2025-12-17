"use client"

import * as React from "react"
import { Card, CardTitle, CardHeader, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

import { sendEmailAction } from "@/lib/actions"
import { Check, Mail, Paperclip } from "lucide-react"

export function EmailForm({ className, domain }: React.ComponentProps<typeof Card> & { domain: string }) {
  const [isHtml, setIsHtml] = React.useState(false)
  const [useHtmlTemplate, setUseHtmlTemplate] = React.useState(false)
  const [hasAttachment, setHasAttachment] = React.useState(false)
  const [emailsInput, setEmailsInput] = React.useState("")
  const [stressMode, setStressMode] = React.useState(false)
  const [count, setCount] = React.useState(1)
  const [intervalMs, setIntervalMs] = React.useState(0)
  const [concurrency, setConcurrency] = React.useState(1)
  const [randomPrefix, setRandomPrefix] = React.useState(false)
  const [domainPrefixValue, setDomainPrefixValue] = React.useState("")
  const [state, formAction, pending] = React.useActionState(sendEmailAction, {
    defaultValues: {
      nickname: "",
      domainPrefix: "",
      replyTo: "",
      subject: "",
      message: "",
      isHtml: false,
      useHtmlTemplate: false,
    },
    success: false,
    errors: null,
  })

  const parsedEmails = React.useMemo(() => {
    const tokens = emailsInput
      .split(/[,\s;]+/)
      .map((v) => v.trim().toLowerCase())
      .filter((v) => v.length > 0)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const validSet = new Set<string>()
    const invalid: string[] = []
    tokens.forEach((t) => {
      if (emailRegex.test(t)) {
        validSet.add(t)
      } else {
        invalid.push(t)
      }
    })
    return { valid: Array.from(validSet), invalid }
  }, [emailsInput])

  async function handleSubmit(formData: FormData) {
    formData.append("isHtml", isHtml.toString())
    formData.append("useHtmlTemplate", useHtmlTemplate.toString())
    formData.append("stressMode", stressMode.toString())
    formData.append("count", String(count))
    formData.append("intervalMs", String(intervalMs))
    formData.append("concurrency", String(concurrency))
    formData.append("randomPrefix", String(randomPrefix))
    await formAction(formData)
  }

  function generatePrefix() {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789"
    let out = ""
    for (let i = 0; i < 8; i++) {
      out += chars[Math.floor(Math.random() * chars.length)]
    }
    setDomainPrefixValue(out)
  }

  function normalizeEmails(raw?: string) {
    const src = typeof raw === "string" ? raw : emailsInput
    const tokens = src
      .split(/[,\s;]+/)
      .map((v) => v.trim().toLowerCase())
      .filter((v) => v.length > 0)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const validSet = new Set<string>()
    tokens.forEach((t) => {
      if (emailRegex.test(t)) validSet.add(t)
    })
    setEmailsInput(Array.from(validSet).join("\n"))
  }

  React.useEffect(() => {
    if (randomPrefix) {
      generatePrefix()
    }
  }, [randomPrefix])

  return (
    <Card className={cn("w-full max-w-md", className)}>
      <CardHeader>
        <CardTitle>发送邮件</CardTitle>
        <CardDescription>使用 @{domain} 发送邮件</CardDescription>
      </CardHeader>
      <form action={handleSubmit}>
        <CardContent className="flex flex-col gap-6">
          {state.success ? (
            <p className="text-muted-foreground flex items-center gap-2 text-sm">
              <Check className="size-4" />
              邮件发送成功！
            </p>
          ) : null}
          {state.errors?.form ? <p className="text-destructive text-sm">{state.errors.form}</p> : null}
          <div className="group/field grid gap-2" data-invalid={!!state.errors?.nickname}>
            <Label htmlFor="nickname" className="group-data-[invalid=true]/field:text-destructive">
              昵称
            </Label>
            <Input
              id="nickname"
              name="nickname"
              placeholder="例如：张三"
              className="group-data-[invalid=true]/field:border-destructive focus-visible:group-data-[invalid=true]/field:ring-destructive"
              disabled={pending}
              aria-invalid={!!state.errors?.nickname}
              aria-errormessage="error-nickname"
              defaultValue={state.defaultValues.nickname}
            />
            {state.errors?.nickname && (
              <p id="error-nickname" className="text-destructive text-sm">
                {state.errors.nickname}
              </p>
            )}
          </div>
          <div className="group/field grid gap-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="stress-mode" className="group-data-[invalid=true]/field:text-destructive">压力模式</Label>
              <Switch id="stress-mode" checked={stressMode} onCheckedChange={setStressMode} disabled={pending} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="grid gap-2">
                <Label htmlFor="count">发送次数</Label>
                <Input
                  id="count"
                  name="count"
                  type="number"
                  min={1}
                  max={500}
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  disabled={pending || !stressMode}
                />
                <p className="text-muted-foreground text-xs">最多 500 次</p>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="intervalMs">发送间隔(ms)</Label>
                <Input
                  id="intervalMs"
                  name="intervalMs"
                  type="number"
                  min={0}
                  max={600000}
                  value={intervalMs}
                  onChange={(e) => setIntervalMs(Number(e.target.value))}
                  disabled={pending || !stressMode}
                />
                <p className="text-muted-foreground text-xs">建议 ≥ 1000</p>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="concurrency">并发</Label>
                <Input
                  id="concurrency"
                  name="concurrency"
                  type="number"
                  min={1}
                  max={2}
                  value={concurrency}
                  onChange={(e) => setConcurrency(Number(e.target.value))}
                  disabled={pending || !stressMode}
                />
                <p className="text-muted-foreground text-xs">受限流约束，最多 2</p>
              </div>
            </div>
          </div>
          <div className="group/field grid gap-2" data-invalid={!!state.errors?.domainPrefix}>
            <div className="flex items-center justify-between">
              <Label htmlFor="domainPrefix" className="group-data-[invalid=true]/field:text-destructive">
                域名前缀
              </Label>
              <Switch id="random-prefix" checked={randomPrefix} onCheckedChange={setRandomPrefix} disabled={pending} />
            </div>
            <div className="flex items-center gap-2">
              <Input
                id="domainPrefix"
                name="domainPrefix"
                placeholder="例如：notifications"
                className="group-data-[invalid=true]/field:border-destructive focus-visible:group-data-[invalid=true]/field:ring-destructive"
                disabled={pending}
                readOnly={randomPrefix}
                aria-invalid={!!state.errors?.domainPrefix}
                aria-errormessage="error-domainPrefix"
                value={domainPrefixValue}
                onChange={(e) => setDomainPrefixValue(e.target.value)}
              />
              <span className="text-muted-foreground">@{domain}</span>
            </div>
            {state.errors?.domainPrefix && (
              <p id="error-domainPrefix" className="text-destructive text-sm">
                {state.errors.domainPrefix}
              </p>
            )}
          </div>
          <div className="group/field grid gap-2" data-invalid={!!state.errors?.emails}>
            <Label htmlFor="emails" className="group-data-[invalid=true]/field:text-destructive">
              收件人 <span aria-hidden="true">*</span>
            </Label>
            <Textarea
              id="emails"
              name="emails"
              placeholder={"可粘贴多个邮箱：每行一个，或用逗号/分号/空格分隔"}
              className={cn(
                "group-data-[invalid=true]/field:border-destructive focus-visible:group-data-[invalid=true]/field:ring-destructive",
                "font-mono"
              )}
              value={emailsInput}
              onChange={(e) => setEmailsInput(e.target.value)}
              onPaste={(e) => {
                const text = e.clipboardData.getData("text")
                if (text) {
                  e.preventDefault()
                  normalizeEmails(text)
                }
              }}
              onBlur={() => normalizeEmails()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === "," || e.key === ";" || e.key === " ") {
                  e.preventDefault()
                  normalizeEmails()
                }
              }}
              disabled={pending}
              aria-invalid={!!state.errors?.emails || parsedEmails.invalid.length > 0}
              aria-errormessage="error-emails"
              rows={6}
            />
            <p className={cn("text-xs", parsedEmails.invalid.length > 0 ? "text-destructive" : "text-muted-foreground")}>
              已识别有效邮箱 {parsedEmails.valid.length} 个
              {parsedEmails.invalid.length > 0
                ? `；无效 ${parsedEmails.invalid.length} 个：${parsedEmails.invalid.slice(0, 5).join(", ")}${
                    parsedEmails.invalid.length > 5 ? "…" : ""
                  }`
                : ""}
              ，系统已自动去重并按行排版
            </p>
            {state.errors?.emails && (
              <p id="error-emails" className="text-destructive text-sm">
                {state.errors.emails}
              </p>
            )}
          </div>
          <div className="group/field grid gap-2" data-invalid={!!state.errors?.replyTo}>
            <Label htmlFor="replyTo" className="group-data-[invalid=true]/field:text-destructive">
              回复地址
            </Label>
            <Input
              id="replyTo"
              name="replyTo"
              type="email"
              placeholder="reply@example.com"
              className="group-data-[invalid=true]/field:border-destructive focus-visible:group-data-[invalid=true]/field:ring-destructive"
              disabled={pending}
              aria-invalid={!!state.errors?.replyTo}
              aria-errormessage="error-replyTo"
              defaultValue={state.defaultValues.replyTo}
            />
            {state.errors?.replyTo && (
              <p id="error-replyTo" className="text-destructive text-sm">
                {state.errors.replyTo}
              </p>
            )}
          </div>
          <div className="group/field grid gap-2" data-invalid={!!state.errors?.subject}>
            <Label htmlFor="subject" className="group-data-[invalid=true]/field:text-destructive">
              主题
            </Label>
            <Input
              id="subject"
              name="subject"
              placeholder="请输入邮件主题"
              className="group-data-[invalid=true]/field:border-destructive focus-visible:group-data-[invalid=true]/field:ring-destructive"
              disabled={pending}
              aria-invalid={!!state.errors?.subject}
              aria-errormessage="error-subject"
              defaultValue={state.defaultValues.subject}
            />
            {state.errors?.subject && (
              <p id="error-subject" className="text-destructive text-sm">
                {state.errors.subject}
              </p>
            )}
          </div>
          {!isHtml && (
            <div className="flex items-center space-x-2">
              <Checkbox
                id="use-html-template"
                checked={useHtmlTemplate}
                onCheckedChange={setUseHtmlTemplate}
                disabled={pending || isHtml}
              />
              <Label htmlFor="use-html-template">使用 HTML 模板发送</Label>
            </div>
          )}
          <div className="flex items-center space-x-2">
            <Switch
              id="html-mode"
              checked={isHtml}
              onCheckedChange={(checked) => {
                setIsHtml(checked)
                if (checked) {
                  setUseHtmlTemplate(false)
                }
              }}
              disabled={pending}
            />
            <Label htmlFor="html-mode">以 HTML 发送</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="has-attachment" checked={hasAttachment} onCheckedChange={setHasAttachment} disabled={pending} />
            <Label htmlFor="has-attachment">包含附件</Label>
          </div>
          {hasAttachment && (
            <div className="group/field grid gap-2" data-invalid={!!state.errors?.attachment}>
              <Label htmlFor="attachment" className="group-data-[invalid=true]/field:text-destructive">
                附件
              </Label>
              <Input
                id="attachment"
                name="attachment"
                type="file"
                className="group-data-[invalid=true]/field:border-destructive focus-visible:group-data-[invalid=true]/field:ring-destructive"
                disabled={pending}
                aria-invalid={!!state.errors?.attachment}
                aria-errormessage="error-attachment"
              />
              {state.errors?.attachment && (
                <p id="error-attachment" className="text-destructive text-sm">
                  {state.errors.attachment}
                </p>
              )}
            </div>
          )}
          <div className="group/field grid gap-2" data-invalid={!!state.errors?.message}>
            <Label htmlFor="message" className="group-data-[invalid=true]/field:text-destructive">
              {isHtml ? "HTML 内容" : "正文"}
            </Label>
            <Textarea
              id="message"
              name="message"
              placeholder={
                isHtml ? "<!DOCTYPE html><html><body><h1>你好</h1></body></html>" : "请输入消息内容..."
              }
              className={cn(
                "group-data-[invalid=true]/field:border-destructive focus-visible:group-data-[invalid=true]/field:ring-destructive",
                isHtml && "font-mono",
              )}
              disabled={pending}
              aria-invalid={!!state.errors?.message}
              aria-errormessage="error-message"
              defaultValue={state.defaultValues.message}
              rows={10}
            />
            {state.errors?.message && (
              <p id="error-message" className="text-destructive text-sm">
                {state.errors.message}
              </p>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" size="sm" disabled={pending}>
            {pending ? (
              "发送中..."
            ) : (
              <>
                <Mail className="mr-2 size-4" />
                发送邮件
              </>
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
