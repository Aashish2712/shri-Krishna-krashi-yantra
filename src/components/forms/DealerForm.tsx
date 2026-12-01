import { useId } from 'react'
import { dealerFieldOrder, dealerInitialValues, validateDealer } from '../../forms/dealerForm.ts'
import { useEnquiryForm } from '../../hooks/useEnquiryForm.ts'
import { useIssueFormatter } from '../../hooks/useIssueFormatter.ts'
import { useStateOptions } from '../../hooks/useStateOptions.ts'
import { useLanguage } from '../../i18n/useLanguage.ts'
import Button from '../ui/Button.tsx'
import FormField from './FormField.tsx'
import FormSummary from './FormSummary.tsx'
import PrototypeNotice from './PrototypeNotice.tsx'
import './Form.css'

function DealerForm() {
  const idPrefix = useId()
  const { t } = useLanguage()
  const { format, formatItems } = useIssueFormatter()
  const stateOptions = useStateOptions()
  const f = t.forms
  const form = useEnquiryForm({
    initialValues: dealerInitialValues,
    validate: validateDealer,
    fieldOrder: dealerFieldOrder,
  })
  const field = (name: (typeof dealerFieldOrder)[number]) => ({
    idPrefix,
    name,
    value: form.values[name],
    error: format(form.errors[name]),
    onChange: form.handleChange,
  })

  return (
    <form className="enquiry-form" onSubmit={form.handleSubmit} noValidate>
      <PrototypeNotice {...f.prototype.dealer} />
      <p className="enquiry-form__required">{f.requiredNote}</p>
      <FormSummary
        status={form.status}
        errors={formatItems(form.errorItems)}
        idPrefix={idPrefix}
        summaryRef={form.summaryRef}
      />

      <div className="enquiry-form__grid">
        <FormField {...field('fullName')} label={f.fields.yourName} autoComplete="name" />
        <FormField
          {...field('mobile')}
          label={f.fields.mobile}
          kind="tel"
          autoComplete="tel"
          placeholder={f.placeholders.mobile}
        />
        <FormField {...field('email')} label={f.fields.email} kind="email" optional autoComplete="email" full />
        <FormField
          {...field('businessName')}
          label={f.fields.businessName}
          autoComplete="organization"
          full
        />
        <FormField {...field('city')} label={f.fields.city} autoComplete="address-level2" />
        <FormField {...field('district')} label={f.fields.district} />
        <FormField
          {...field('state')}
          label={f.fields.state}
          kind="select"
          options={stateOptions}
          autoComplete="address-level1"
          full
        />
        <FormField
          {...field('businessDetails')}
          label={f.fields.businessDetails}
          kind="textarea"
          optional
          hint={f.hints.businessDetails}
          full
        />
        <FormField {...field('message')} label={f.fields.dealerMessage} kind="textarea" optional full />
      </div>

      <div className="enquiry-form__actions">
        <Button type="submit" variant="secondary">
          {f.submit.dealer}
        </Button>
        <Button variant="outline" onClick={form.reset}>
          {f.clear}
        </Button>
      </div>
    </form>
  )
}

export default DealerForm
