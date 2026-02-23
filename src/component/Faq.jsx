import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const items = [
  {
    value: "item-1",
    trigger: "Is this template completely free to use?",
    content:
      "Yes, this template is completely free to use..",
  },
  {
    value: "item-2",
    trigger: "Can I use it in a commercial project?",
    content:
      "Yes,this you can.",
  },
  {
    value: "item-3",
    trigger: "What is your refund policy?",
    content:
      "If you're unhappy with your purchase for any reason,email us within 90 days and we'll refund you in full, no questions asked.",
  },
  {
    value: "item-4",
    trigger: "Do you offer technical support?",
    content:
      "No, we don't offer technical support for free downloads.Please purchase a support plan to get 6 months of support.",
  },
]

export default function Faq() {
  return (
    <div className=" flex flex-col justify-center items-center">
    <Accordion
      type="single"
      collapsible
      defaultValue="item-1"
      className="max-w-3xl w-full space-y-4"
    >
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value} className="bg-zinc-900 border-none rounded-xl px-6 ">
          <AccordionTrigger className="text-left text-white text-lg leading-tight  tracking-wide hover:no-underline">{item.trigger}</AccordionTrigger>
          <AccordionContent className="text-gray-400  text-lg leading-relaxed tracking-tight  pb-6">{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
    </div> 
  )
}
