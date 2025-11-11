import { useState } from 'react';
import { HiMinusCircle, HiPlusCircle } from 'react-icons/hi2';
import { classNames } from '../utils';

const faqs = [
  {
    id: crypto.randomUUID(),
    question: 'What is The Influential Content ?',
    answer:
      "Hello What's up? The Influential Content is a content writing service providing quality and easy to understand content for businesses and individuals. We specialize in copywriting, journalism, translation, and copyediting. Ultimately, we want to create clean, compelling, relevant content.",
  },
  {
    id: crypto.randomUUID(),
    question: 'How do I place an order ?',
    answer:
      'To place an order, simply visit our website, choose the type of content you need, and provide the necessary details about the content. you can just simply place your order by contacting us directly via email akshitajain411@gmail.com or phone +91 9649020413. Once you confirm your order, we’ll start working on it right away.',
  },
  {
    id: crypto.randomUUID(),
    question: 'How long does it take to complete my order ?',
    answer:
      'It takes us a different amount of time to process your order based on the type of content and its length. Smaller tasks could take a couple of hours and larger projects a few days. We always give you an estimated time of arrival and update you on a progress.',
  },
  {
    id: crypto.randomUUID(),
    question: 'Can I request changes to the content ?',
    answer:
      'Yes We’ll be glad to make edits. If anything’s wrong, just tell us the changes you’d like to see, and we’ll make it to your satisfaction.',
  },
  {
    id: crypto.randomUUID(),
    question: 'How do I know this content will be unique ?',
    answer:
      'Our content is seen to be unique for which we are proud of. None of our pieces use AI, and none are copied. Your content will be original and nothing else like it.',
  },
  {
    id: crypto.randomUUID(),
    question: 'What if I have immediate content requirements ?',
    answer:
      'If you have an immediate request, just contact us.We will work hard to give your project a priority and complete it as soon as possible without sacrificing quality.',
  },
  {
    id: crypto.randomUUID(),
    question: 'What type of payment do you accept ?',
    answer:
      'Payments are secure online via credit/debit cards and other methods. you can order and pay simply and securely.',
  },
  {
    id: crypto.randomUUID(),
    question: 'I need to reach customer support, how do I do that ?',
    answer:
      'You can get in touch with our customer support team by sending an email',
  },
];

export default function FaqsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  function handleToggle(index: number) {
    setActiveIndex(index);
  }

  return (
    <section
      id={'faqs'}
      className={
        'max-w-[85em] mx-auto px-4 py-10 md:py-12 lg:py-14 xl:py-16 space-y-4 md:space-y-8 lg:space-y-10 xl:space-y-12'
      }>
      <div className={'space-y-4 md:space-y-6 lg:space-y-8 max-w-5xl mx-auto'}>
        <h2
          className={
            'text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center text-primary-700'
          }>
          Frequently Asked Questions
        </h2>
        <div>
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className={
                'space-y-2 md:space-y-4 lg:space-y-6 transition duration-500'
              }>
              <button
                className={classNames(
                  'flex items-center justify-between w-full px-2 py-4 rounded-lg bg-primary-100 transition-all delay-100 ease-in-out text-lg font-normal leading-8 text-primary-800 duration-500 group hover:text-primary-600 accordion-toggle group-hover:text-primary-600 accordion-active:text-indigo-600 accordion-active:font-medium',
                  activeIndex === index ? 'text-primary-600 font-medium' : ''
                )}
                onClick={() => handleToggle(index)}>
                <h5 className={'font-semibold'}>{faq.question}</h5>

                {activeIndex === index ? (
                  <HiMinusCircle className={'size-4 md:size-6'} />
                ) : (
                  <HiPlusCircle className={'size-4 md:size-6'} />
                )}
              </button>
              <div
                className={classNames(
                  'w-full px-0 pr-2 overflow-hidden transition-all delay-300 duration-1000 ease-in-out',
                  activeIndex === index ? 'active' : '',
                  activeIndex === index ? 'h-fit' : 'h-0'
                )}
                // style={{ maxHeight: activeIndex === index ? '120px' : '0' }}
                aria-labelledby={faq.id}>
                <p className='px-4 pb-4 text-base font-normal text-gray-600 '>
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
