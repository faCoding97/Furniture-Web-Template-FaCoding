import site from '@/data/site.json'
import Accordion from '@/components/widgets/Accordion'

export default function FAQ(){
  return <Accordion items={site.faq.slice(0,4)} />
}