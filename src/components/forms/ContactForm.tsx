import { useId } from 'react'
import { contactFieldOrder, contactInitialValues, validateContact } from '../../forms/contactForm.ts'
import { useEnquiryForm } from '../../hooks/useEnquiryForm.ts'
import { useIssueFormatter } from '../../hooks/useIssueFormatter.ts'
import { useLanguage } from '../../i18n/useLanguage.ts'
import Button from '../ui/Button.tsx'
import FormField from './FormField.tsx'
import FormSummary from './FormSummary.tsx'
import PrototypeNotice from './PrototypeNotice.tsx'
import './Form.css'

function ContactForm() {
  const idPrefix = useId()
  const { t } = useLanguage()
  const { format, formatItems } = useIssueFormatter()
  const f = t.forms
  const form = useEnquiryForm({
    initialValues: contactInitialValues,
    validate: validateContact,
    fieldOrder: contactFieldOrder,
  })
  const field = (name: (typeof contactFieldOrder)[number]) => ({
    idPrefix,
    name,
    value: form.values[name],
    error: format(form.errors[name]),
    onChange: form.handleChange,
  })

  return (
    <form className="enquiry-form" onSubmit={form.handleSubmit} noValidate>
      <PrototypeNotice {...f.prototype.contact} />
      <p className="enquiry-form__required">{f.requiredNote}</p>
      <FormSummary
        status={form.status}
        errors={formatItems(form.errorItems)}
        idPrefix={idPrefix}
        summaryRef={form.summaryRef}
      />

      <div className="enquiry-form__grid">
        <FormField {...field('fullName')} label={f.fields.fullName} autoComplete="name" />
        <FormField
          {...field('mobile')}
          label={f.fields.mobile}
          kind="tel"
          autoComplete="tel"
          placeholder={f.placeholders.mobile}
        />
        <FormField {...field('email')} label={f.fields.email} kind="email" optional autoComplete="email" full />
        <FormField {...field('message')} label={f.fields.yourMessage} kind="textarea" rows={5} full />
      </div>

      <div className="enquiry-form__actions">
        <Button type="submit" variant="secondary">
          {f.submit.contact}
        </Button>
        <Button variant="outline" onClick={form.reset}>
          {f.clear}
        </Button>
      </div>
    </form>
  )
}

export default ContactForm
