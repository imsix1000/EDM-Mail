import { z } from "zod"

export const emailFormSchema = z.object({
  nickname: z
    .string()
    .max(32, { message: "昵称最多 32 个字符" })
    .optional()
    .or(z.literal("").transform(() => undefined)),
  domainPrefix: z
    .string()
    .max(32, { message: "域名前缀最多 32 个字符" })
    .regex(/^[a-zA-Z0-9-]+$/, { message: "域名前缀仅可包含字母、数字与短横线" })
    .optional()
    .or(z.literal("").transform(() => undefined)),
  emails: z
    .array(z.string().email({ message: "邮箱地址格式不正确" }))
    .min(1, { message: "至少需要一个收件人" }),
  subject: z
    .string()
    .max(100, { message: "主题最多 100 个字符" })
    .optional()
    .or(z.literal("").transform(() => undefined)),
  message: z
    .string()
    .min(0, { message: "正文至少需要 0 个字符" })
    .max(1000000000000000, { message: "正文过长" }),
  stressMode: z.boolean().default(false),
  count: z.coerce.number().int().min(1, { message: "发送次数至少为 1 次" }).max(500, { message: "发送次数最多为 500 次" }).default(1),
  intervalMs: z.coerce.number().min(0, { message: "发送间隔不能为负数" }).max(600000, { message: "发送间隔过长" }).default(0),
  concurrency: z.coerce.number().int().min(1, { message: "并发至少为 1" }).max(2, { message: "并发最多为 2（受限流约束）" }).default(1),
  randomPrefix: z.boolean().default(false),
  replyTo: z
    .string()
    .email({ message: "回复地址邮箱格式不正确" })
    .optional()
    .or(z.literal("").transform(() => undefined)),
  isHtml: z.boolean().default(false),
  useHtmlTemplate: z.boolean().default(false),
  attachment: z.any().optional().nullable(),
})
