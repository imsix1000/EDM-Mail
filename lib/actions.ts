"use server"

import { emailFormSchema } from "@/lib/schema"
import { z } from "zod"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

const htmlTemplate = `
<!doctype html>
<html lang="en">
  <head>
    <title></title>
    <!--[if !mso]><!-- -->
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <!--<![endif]-->
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <style type="text/css">
      #outlook a {
        padding: 0;
      }
      .ReadMsgBody {
        width: 100%;
      }
      .ExternalClass {
        width: 100%;
      }
      .ExternalClass * {
        line-height: 100%;
      }
      body {
        margin: 0;
        padding: 0;
        -webkit-text-size-adjust: 100%;
        -ms-text-size-adjust: 100%;
      }
      table,
      td {
        border-collapse: collapse;
        mso-table-lspace: 0pt;
        mso-table-rspace: 0pt;
      }
      img {
        border: 0;
        height: auto;
        line-height: 100%;
        outline: none;
        text-decoration: none;
        -ms-interpolation-mode: bicubic;
      }
      p {
        display: block;
        margin: 13px 0;
      }
    </style>
    <!--[if !mso]><!-->
    <style type="text/css">
      @media only screen and (max-width: 480px) {
        @-ms-viewport {
          width: 320px;
        }
        @viewport {
          width: 320px;
        }
      }
    </style>
    <!--<![endif]-->
    <!--[if mso]>
      <xml>
        <o:OfficeDocumentSettings>
          <o:AllowPNG />
          <o:PixelsPerInch>96</o:PixelsPerInch>
        </o:OfficeDocumentSettings>
      </xml>
    <![endif]-->
    <!--[if lte mso 11]>
      <style type="text/css">
        .outlook-group-fix {
          width: 100% !important;
        }
      </style>
    <![endif]-->
    <style type="text/css">
      @media only screen and (min-width: 480px) {
        .mj-column-per-100 {
          width: 100% !important;
          max-width: 100%;
        }
      }
    </style>
    <style type="text/css">
      @media only screen and (max-width: 480px) {
        table.full-width-mobile {
          width: 100% !important;
        }
        td.full-width-mobile {
          width: auto !important;
        }
      }
    </style>
    <style type="text/css">
      h1 {
        font-family: -apple-system, system-ui, BlinkMacSystemFont;
        font-size: 24px;
        font-weight: 600;
        line-height: 24px;
        text-align: left;
        color: #333333;
        padding-bottom: 18px;
      }

      p {
        font-family: -apple-system, system-ui, BlinkMacSystemFont;
        font-size: 15px;
        font-weight: 300;
        line-height: 24px;
        text-align: left;
        color: #333333;
      }

      a {
        color: #0867ec;
        font-weight: 400;
      }
      a.footer-link {
        color: #888888;
      }
      strong {
        font-weight: 500;
      }
    </style>
  </head>
  <body style="background-color: #ffffff">
    <div
      style="
        display: none;
        font-size: 1px;
        color: #ffffff;
        line-height: 1px;
        max-height: 0px;
        max-width: 0px;
        opacity: 0;
        overflow: hidden;
      "
    >

    </div>
    <div style="background-color: #ffffff">
      <!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" style="width:600px;" width="600" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]-->
      <div
        style="
          background: #ffffff;
          background-color: #ffffff;
          margin: 0px auto;
          max-width: 600px;
        "
      >
        <table
          align="center"
          border="0"
          cellpadding="0"
          cellspacing="0"
          role="presentation"
          style="background: #ffffff; background-color: #ffffff; width: 100%"
        >
          <tbody>
            <tr>
              <td
                style="
                  direction: ltr;
                  font-size: 0px;
                  padding: 20px 0;
                  text-align: center;
                  vertical-align: top;
                "
              >
                <!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:600px;" ><![endif]-->
                <div
                  class="mj-column-per-100 outlook-group-fix"
                  style="
                    font-size: 13px;
                    text-align: left;
                    direction: ltr;
                    display: inline-block;
                    vertical-align: top;
                    width: 100%;
                  "
                >
                  <table
                    border="0"
                    cellpadding="0"
                    cellspacing="0"
                    role="presentation"
                    style="vertical-align: top"
                    width="100%"
                  >
                    <tr>
                      <td
                        align="left"
                        style="
                          font-size: 0px;
                          padding: 10px 25px;
                          padding-top: 24px;
                          padding-bottom: 24px;
                          word-break: break-word;
                        "
                      >
                        <div
                          style="
                            font-family:
                              -apple-system, system-ui, BlinkMacSystemFont;
                            font-size: 15px;
                            font-weight: 300;
                            line-height: 24px;
                            text-align: left;
                            color: #333333;
                          "
                        >
                          <h1>{sub}</h1>
<p>{content}</p>

                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td
                        align="left"
                        style="
                          font-size: 0px;
                          padding: 10px 25px;
                          word-break: break-word;
                        "
                      >
                        <div
                          style="
                            font-family:
                              -apple-system, system-ui, BlinkMacSystemFont;
                            font-size: 15px;
                            font-weight: 300;
                            line-height: 24px;
                            text-align: left;
                            color: #333333;
                          "
                        >
                          <strong>Tech-Art</strong>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td
                        style="
                          font-size: 0px;
                          padding: 10px 25px;
                          word-break: break-word;
                        "
                      >
                        <p
                          style="
                            border-top: solid 1px #e8e8e8;
                            font-size: 1;
                            margin: 0px auto;
                            width: 100%;
                          "
                        ></p>
                        <!--[if mso | IE
                          ]><table
                            align="center"
                            border="0"
                            cellpadding="0"
                            cellspacing="0"
                            style="
                              border-top: solid 1px #e8e8e8;
                              font-size: 1;
                              margin: 0px auto;
                              width: 550px;
                            "
                            role="presentation"
                            width="550px"
                          >
                            <tr>
                              <td style="height: 0; line-height: 0">&nbsp;</td>
                            </tr>
                          </table><!
                        [endif]-->
                      </td>
                    </tr>
                    <tr>
                      <td
                        align="left"
                        style="
                          font-size: 0px;
                          padding: 10px 25px;
                          word-break: break-word;
                        "
                      >
                        <div
                          style="
                            font-family:
                              -apple-system, system-ui, BlinkMacSystemFont;
                            font-size: 12px;
                            font-weight: 300;
                            line-height: 24px;
                            text-align: left;
                            color: #888888;
                          "
                        >
                          © 2025 Tech-Art Studio
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td
                        align="left"
                        style="
                          font-size: 0px;
                          padding: 10px 25px;
                          word-break: break-word;
                        "
                      >
                        <div
                          style="
                            font-family:
                              -apple-system, system-ui, BlinkMacSystemFont;
                            font-size: 12px;
                            font-weight: 300;
                            line-height: 24px;
                            text-align: left;
                            color: #888888;
                          "
                        >
                          For questions contact <a
                            href="mailto:www@xyehr.cn"
                            class="footer-link"
                            >www@xyehr.cn</a
                          >
                        </div>
                      </td>
                    </tr>

                  </table>
                </div>
                <!--[if mso | IE]></td></tr></table><![endif]-->
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <!--[if mso | IE]></td></tr></table><![endif]-->
    </div>
  </body>
</html>
`

export async function sendEmailAction(_prevState: unknown, formData: FormData) {
  const defaultValues = z.record(z.string(), z.string()).parse(Object.fromEntries(formData.entries()))

  try {
    const rawEmails = formData.getAll("emails")
    let emails: string[] = []
    if (rawEmails.length === 1 && typeof rawEmails[0] === "string") {
      emails = (rawEmails[0] as string)
        .split(/[,\s;]+/)
        .map((v) => v.trim())
        .filter((v) => v.length > 0)
    } else if (rawEmails.length > 1) {
      emails = rawEmails.filter((v): v is string => typeof v === "string").map((v) => v.trim()).filter((v) => v.length > 0)
    } else {
      const single = formData.get("email")
      if (typeof single === "string") {
        emails = single
          .split(/[,\s;]+/)
          .map((v) => v.trim())
          .filter((v) => v.length > 0)
      }
    }
    emails = Array.from(new Set(emails.map((e) => e.toLowerCase())))

    const data = emailFormSchema.parse({
      ...Object.fromEntries(formData.entries()),
      isHtml: formData.get("isHtml") === "true",
      useHtmlTemplate: formData.get("useHtmlTemplate") === "true",
      attachment: formData.get("attachment"),
      emails,
      randomPrefix: formData.get("randomPrefix") === "true",
      stressMode: formData.get("stressMode") === "true",
      count: Number(formData.get("count") ?? 1),
      intervalMs: Number(formData.get("intervalMs") ?? 0),
      concurrency: Number(formData.get("concurrency") ?? 1),
    })

    const { nickname, domainPrefix, randomPrefix, emails: toList, subject, message, isHtml, useHtmlTemplate, attachment, stressMode, count, intervalMs, concurrency, replyTo } = data

    let htmlContent: string | undefined
    let textContent: string | undefined

    if (isHtml) {
      htmlContent = message
    } else if (useHtmlTemplate) {
      htmlContent = htmlTemplate.replace("{sub}", subject).replace("{content}", message)
    } else {
      textContent = message
    }

    const generatePrefix = () => {
      const chars = "abcdefghijklmnopqrstuvwxyz0123456789"
      let out = ""
      for (let i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * chars.length)]
      return out
    }
    const baseData: any = {
      subject: subject ?? "",
      html: htmlContent,
      text: textContent,
    }
    if (replyTo) {
      baseData.reply_to = replyTo
    }
    const withAttachment = async (data: any) => {
      if (attachment instanceof File) {
        const buffer = await attachment.arrayBuffer()
        data.attachments = [
          {
            filename: attachment.name,
            content: Buffer.from(buffer),
          },
        ]
      }
      return data
    }

    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
    const displayName = nickname ?? "Mailer"
    const defaultPrefix = domainPrefix ?? "noreply"
    const sendOnce = async (to: string[] | string, fromPrefix: string) => {
      try {
        const payload = await withAttachment({
          from: `${displayName} <${fromPrefix}@${process.env.DOMAIN}>`,
          to,
          ...baseData,
        })
        return await resend.emails.send(payload)
      } catch (e: any) {
        const retryAfter =
          typeof e?.response?.headers?.["retry-after"] === "string"
            ? parseInt(e.response.headers["retry-after"], 10) * 1000
            : 2000
        await sleep(isNaN(retryAfter) ? 2000 : retryAfter)
        const retryPayload = await withAttachment({
          from: `${displayName} <${fromPrefix}@${process.env.DOMAIN}>`,
          to,
          ...baseData,
        })
        return await resend.emails.send(retryPayload)
      }
    }

    if (stressMode) {
      const limit = Math.min(concurrency ?? 1, 2)
      const windowMs = 1000
      let sent = 0
      while (sent < count) {
        const batchSize = Math.min(limit, count - sent)
        let batch: Promise<any>[] = []
        if (randomPrefix) {
          for (let i = 0; i < batchSize; i++) {
            for (const recipient of toList) {
              batch.push(sendOnce(recipient, generatePrefix()))
            }
          }
        } else {
          for (let i = 0; i < batchSize; i++) {
            batch.push(sendOnce(toList, defaultPrefix))
          }
        }
        await Promise.all(batch)
        sent += batchSize
        if (sent < count) {
          await sleep(Math.max(intervalMs ?? 0, windowMs))
        }
      }
    } else {
      if (randomPrefix) {
        for (const recipient of toList) {
          await sendOnce(recipient, generatePrefix())
        }
      } else {
        await sendOnce(toList, defaultPrefix)
      }
    }

    return {
      defaultValues: {
        nickname: "",
        domainPrefix: "",
        replyTo: "",
        subject: "",
        message: "",
      },
      success: true,
      errors: null,
    }
  } catch (error) {
    console.error("Error in sendEmailAction:", error)
    if (error instanceof z.ZodError) {
      return {
        defaultValues,
        success: false,
        errors: Object.fromEntries(
          Object.entries(error.flatten().fieldErrors).map(([key, value]) => [key, value?.join(", ")]),
        ),
      }
    }

    return {
      defaultValues,
      success: false,
      errors: {
        form: error instanceof Error ? error.message : "Failed to send email. Please try again.",
      },
    }
  }
}
