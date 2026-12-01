import { useId } from 'react'
import {
  OTHER_PRODUCT,
  getQuoteInitialValues,
  quoteFieldOrder,
  validateQuote,
} from '../../forms/quoteForm.ts'
import { useEnquiryForm } from '../../hooks/useEnquiryForm.ts'
import { useIssueFormatter } from '../../hooks/useIssueFormatter.ts'
import { useProducts } from '../../hooks/useProducts.ts'
import { useStateOptions } from '../../hooks/useStateOptions.ts'
import { useLanguage } from '../../i18n/useLanguage.ts'
import Button from '../ui/Button.tsx'
import FormField from './FormField.tsx'
import FormSummary from './FormSummary.tsx'
import PrototypeNotice from './PrototypeNotice.tsx'
import SelectedProductCard from './SelectedProductCard.tsx'
import './Form.css'

interface QuoteFormProps {
  /** Product slug to preselect (from the product page link), or empty. */
  initialProduct: string
}

function QuoteForm({ initialProduct }: QuoteFormProps) {
  const idPrefix = useId()
  const { t } = useLanguage()
  const { format, formatItems } = useIssueFormatter()
  const stateOptions = useStateOptions()
  const products = useProducts()
  const f = t.forms
  const form = useEnquiryForm({
    initialValues: getQuoteInitialValues(initialProduct),
    validate: validateQuote,
    fieldOrder: quoteFieldOrder,
  })
  const field = (name: (typeof quoteFieldOrder)[number]) => ({
    idPrefix,
    name,
    value: form.values[name],
    error: format(form.errors[name]),
    onChange: form.handleChange,
  })
  // Option values are slugs (never translated); only labels change with the language.
  const productOptions = [
    ...products.map((product) => ({ value: product.slug, label: product.name })),
    { value: OTHER_PRODUCT, label: f.otherProduct },
  ]

  return (
    <form className="enquiry-form" onSubmit={form.handleSubmit} noValidate>
      <PrototypeNotice {...f.prototype.quote} />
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
        <FormField
          {...field('state')}
          label={f.fields.state}
          kind="select"
          options={stateOptions}
          autoComplete="address-level1"
        />
        <FormField {...field('district')} label={f.fields.district} autoComplete="address-level2" />
        <FormField {...field('product')} label={f.fields.product} kind="select" options={productOptions} full />
        {form.values.product ? (
          <div className="form-field--full">
            <SelectedProductCard slug={form.values.product} />
          </div>
        ) : null}
        <FormField
          {...field('quantity')}
          label={f.fields.quantity}
          kind="number"
          placeholder={f.placeholders.quantity}
        />
        <FormField
          {...field('tractorHp')}
          label={f.fields.tractorHp}
          kind="number"
          optional
          hint={f.hints.tractorHp}
        />
        <FormField {...field('message')} label={f.fields.message} kind="textarea" optional full />
      </div>

      <div className="enquiry-form__actions">
        <Button type="submit" variant="secondary">
          {f.submit.quote}
        </Button>
        <Button variant="outline" onClick={form.reset}>
          {f.clear}
        </Button>
      </div>
    </form>
  )
}

export default QuoteForm
