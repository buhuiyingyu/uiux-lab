import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from './accordion'
export function AccordionExample() {
  return (
    <Accordion>
      <AccordionItem value="details">
        <AccordionTrigger>详细信息</AccordionTrigger>
        <AccordionContent>展开内容</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
