const MESSAGES = {
  quiz: {
  'Go-Getter': (name, link, rpmName) => `Hi ${name},

I wanted to share a quick activity with you: How do you think about money?
It is a 4-question quiz that takes less than 2 minutes.

Please try it here:

${link}

Best regards,

${rpmName}
Edelweiss Life Insurance Company`,
  'Protector': (name, link, rpmName) => `Hi ${name},

I wanted to share a quick activity with you: How do you think about money?
It is a 4-question quiz that takes less than 2 minutes.

Please try it here:

${link}

Best regards,

${rpmName}
Edelweiss Life Insurance Company`,
  'Caregiver': (name, link, rpmName) => `Hi ${name},

I wanted to share a quick activity with you: How do you think about money?
It is a 4-question quiz that takes less than 2 minutes.

Please try it here:

${link}

Best regards,

${rpmName}
Edelweiss Life Insurance Company`,
  'Thinker':   (name, link, rpmName) => `Hi ${name},

I wanted to share a quick activity with you: How do you think about money?
It is a 4-question quiz that takes less than 2 minutes.

Please try it here:

${link}

Best regards,

${rpmName}
Edelweiss Life Insurance Company`,
  generic:     (name, link, rpmName) => `Hi ${name},

I wanted to share a quick activity with you: How do you think about money?
It is a 4-question quiz that takes less than 2 minutes.

Please try it here:

${link}

Best regards,

${rpmName}
Edelweiss Life Insurance Company`,
  },
  'fire-calculator': {
    'Go-Getter': (name, link) => `Hi ${name}! This shows you exactly when you can stop working and start living fully. ${link}`,
    'Protector': (name, link) => `Hi ${name}! Here's a tool to plan your retirement so your family is always secure. ${link}`,
    'Caregiver': (name, link) => `Hi ${name}! This shows you how to build enough so the people who depend on you always have what they need. ${link}`,
    'Thinker':   (name, link) => `Hi ${name}! Retirement corpus calculator. Enter your numbers and see the projection. ${link}`,
    generic:     (name, link) => `Hi ${name}! This tool shows you exactly when you could retire based on your savings. ${link}`,
  },
  'protection-gap': {
    'Go-Getter': (name, link) => `Hi ${name}! Quick check — is your cover keeping up with everything you've built? ${link}`,
    'Protector': (name, link) => `Hi ${name}! Here's a calculator to check if your family is fully covered if something unexpected happens. ${link}`,
    'Caregiver': (name, link) => `Hi ${name}! This shows whether the people you love would be taken care of if you weren't around. ${link}`,
    'Thinker':   (name, link) => `Hi ${name}! Protection gap calculator — income, liabilities, current cover. See the number. ${link}`,
    generic:     (name, link) => `Hi ${name}! A quick check to see if your life cover is adequate for your family. ${link}`,
  },
  poll: {
    'Go-Getter': (name, link) => `Hi ${name}! One quick question — I think I already know your answer. ${link}`,
    'Protector': (name, link) => `Hi ${name}! One quick question about money. Curious what you'd do. ${link}`,
    'Caregiver': (name, link) => `Hi ${name}! A fun one-tap question. Takes 5 seconds. ${link}`,
    'Thinker':   (name, link) => `Hi ${name}! One question. No right or wrong. Just curious about your instinct. ${link}`,
    generic:     (name, link) => `Hi ${name}! One quick question — curious what you think. ${link}`,
  },
  mood: {
    'Go-Getter': (name, link) => `Hi ${name}! How's the financial energy right now? One tap to tell me. ${link}`,
    'Protector': (name, link) => `Hi ${name}! Quick check-in — how are you feeling about money this month? ${link}`,
    'Caregiver': (name, link) => `Hi ${name}! How are you feeling about things right now? A quick one-tap check-in. ${link}`,
    'Thinker':   (name, link) => `Hi ${name}! One-tap check-in on your current money mindset. ${link}`,
    generic:     (name, link) => `Hi ${name}! How are you feeling about money right now? One tap. ${link}`,
  },
  'life-word': {
    'Go-Getter': (name, link) => `Hi ${name}! Today's Life Word — can you crack it before your coffee gets cold? ${link}`,
    'Protector': (name, link) => `Hi ${name}! Today's Life Word — a financial term that every planner should know. ${link}`,
    'Caregiver': (name, link) => `Hi ${name}! Something fun for today — a financial word game that explains a term simply. ${link}`,
    'Thinker':   (name, link) => `Hi ${name}! Today's Life Word — a financial term, Wordle-style. Worth knowing. ${link}`,
    generic:     (name, link) => `Hi ${name}! Here's today's Life Word — a financial term explained simply through a quick game. ${link}`,
  },
  'renewal-card': {
    'Go-Getter': (name, link) => `Hi ${name} 👋 Your policy renewal is coming up — here's a quick update put together just for you. ${link}`,
    'Thinker':   (name, link) => `Hi ${name} 👋 Your renewal details are ready for review. Take a look when you get a moment. ${link}`,
    'Protector': (name, link) => `Hi ${name} 👋 Wanted to make sure your family's cover stays uninterrupted. Here's your renewal update. ${link}`,
    'Caregiver': (name, link) => `Hi ${name} 👋 Just checking in — your renewal is coming up and I've put this together for you. ${link}`,
    generic:     (name, link) => `Hi ${name} 👋 Your policy renewal is coming up. Here's a quick update for you. ${link}`,
  },
  creative: {
    'Go-Getter': (name, link) => `Hi ${name}! Sharing this with you — keep winning. ${link}`,
    'Protector': (name, link) => `Hi ${name}! Sharing this with you and your family. ${link}`,
    'Caregiver': (name, link) => `Hi ${name}! Thought of you and wanted to share this. ${link}`,
    'Thinker':   (name, link) => `Hi ${name}! Sharing this with you. ${link}`,
    generic:     (name, link) => `Hi ${name}! Sharing this with you — hope it brings a smile. ${link}`,
  },
  'financial-playbook-kids': {
    generic: (name, link) => `Hi ${name},

As parents, teaching our children how to make smart money choices early sets them up for lifelong independence.

We've put together a quick 1-minute guide featuring 5 essential financial rules to help pass down smart money habits to the next generation.

Read it here: ${link}

Feel free to share this with anyone in your network who might benefit from it!`,
  },
  'bonus-announcement': {
    generic: (name, link, _rpmName, _productName, context = {}) => `Hi ${name},

Good news!

We've declared our *14th consecutive annual bonus* on your policy${renewalPolicyInline(context)}.

Click the image to view your bonus amount details.

${link}`,
  },
}

// Persona-specific messages for word-hunt and book-insight
const PERSONA_MESSAGES = {
  'word-hunt': {
    'Go-Getter': (name, link, rpmName) => `Hi ${name},

Challenge accepted? This word hunt puzzle tests your financial knowledge in under a minute. Speed and smarts required — let's see if you can crack all three.

Give it a try now:

🧩 ${link}

Best regards,

${rpmName}`,
    'Protector': (name, link, rpmName) => `Hi ${name},

We've created this word hunt to help you learn 3 key wealth protection concepts. Understanding these terms ensures your family's financial security.

Give it a try now:

🧩 ${link}

Best regards,

${rpmName}`,
    'Caregiver': (name, link, rpmName) => `Hi ${name},

A fun way to learn important financial concepts — this word hunt breaks down wealth ideas in a gentle, gamified format. Perfect for growing your money knowledge.

Give it a try now:

🧩 ${link}

Best regards,

${rpmName}`,
    'Thinker': (name, link, rpmName) => `Hi ${name},

Designed for the analytical mind — this word hunt challenges you to find 3 hidden financial terms in a logical puzzle grid. Data-backed financial learning.

Give it a try now:

🧩 ${link}

Best regards,

${rpmName}`,
    generic: (name, link, rpmName) => `Hi ${name},

We have designed this interactive word hunt puzzle and wanted to share it with you. It will take less than a minute to play and breaks down core wealth concepts through a simple, gamified crossword grid.

Give it a try now:

🧩 ${link}

Best regards,

${rpmName}`
  },
  'book-insight': {
    'Go-Getter': (name, link, rpmName) => `Hi ${name},

  Thought I'd share a quick 60-sec read from "I Will Teach You To Be Rich" on how automation can make savings easier.
  Hope you enjoy it.

  📲 ${link}

  Best regards,

  ${rpmName}`,
    'Protector': (name, link, rpmName) => `Hi ${name},

  Thought I'd share a quick 60-sec read from "I Will Teach You To Be Rich" on how automation can make savings easier.
  Hope you enjoy it.

  📲 ${link}

  Best regards,

  ${rpmName}`,
    'Caregiver': (name, link, rpmName) => `Hi ${name},

  Thought I'd share a quick 60-sec read from "I Will Teach You To Be Rich" on how automation can make savings easier.
  Hope you enjoy it.

  📲 ${link}

  Best regards,

  ${rpmName}`,
    'Thinker': (name, link, rpmName) => `Hi ${name},

  Thought I'd share a quick 60-sec read from "I Will Teach You To Be Rich" on how automation can make savings easier.
  Hope you enjoy it.

  📲 ${link}

  Best regards,

  ${rpmName}`,
    generic: (name, link, rpmName) => `Hi ${name},

  Thought I'd share a quick 60-sec read from "I Will Teach You To Be Rich" on how automation can make savings easier.
  Hope you enjoy it.

  📲 ${link}

  Best regards,

  ${rpmName}`
  },
  'mood': {
    'Go-Getter': (name, link, rpmName) => `Hi ${name},

This is a quick 4-question profile assessment for you. It will take less than a minute to complete and instantly shows your natural money style.

Let me know if it matches how you think. Give it a try now:

📊 ${link}

Best regards,

${rpmName}`,
    'Protector': (name, link, rpmName) => `Hi ${name},

This is a quick 4-question profile assessment for you. It will take less than a minute to complete and helps you understand your natural approach to money and security.

Let me know if it resonates with you. Give it a try now:

📊 ${link}

Best regards,

${rpmName}`,
    'Caregiver': (name, link, rpmName) => `Hi ${name},

This is a quick 4-question profile assessment for you. It will take less than a minute to complete and reveals your natural style in caring for money and loved ones.

Let me know what you think. Give it a try now:

📊 ${link}

Best regards,

${rpmName}`,
    'Thinker': (name, link, rpmName) => `Hi ${name},

This is a quick 4-question profile assessment for you. It will take less than a minute to complete and maps your natural thinking style about money.

See if it aligns with how you see things. Give it a try now:

📊 ${link}

Best regards,

${rpmName}`,
    generic: (name, link, rpmName) => `Hi ${name},

This is a quick 4-question profile assessment for you. It will take less than a minute to complete and instantly maps out your natural style to a financial personality profile.

Do let me know if it relates to your financial personality. Give it a try now:

📊 ${link}

Best regards,

${rpmName}`
  },
  'renewal-card': {
    'Go-Getter': (name, link, rpmName, context = {}) => `Hi ${name} 👋 Your policy renewal is coming up${renewalPolicyInline(context)} — here's a quick update put together just for you.

${link}

Best regards,

${rpmName}`,
    'Protector': (name, link, rpmName, context = {}) => `Hi ${name} 👋 Wanted to make sure your family's cover stays uninterrupted. Your policy renewal is coming up${renewalPolicyInline(context)}.

${link}

Best regards,

${rpmName}`,
    'Caregiver': (name, link, rpmName, context = {}) => `Hi ${name} 👋 Just checking in — your renewal is coming up${renewalPolicyInline(context)} and I've put this together for you.

${link}

Best regards,

${rpmName}`,
    'Thinker': (name, link, rpmName, context = {}) => `Hi ${name} 👋 Your policy renewal is coming up${renewalPolicyInline(context)}. Your details are ready for review.

${link}

Best regards,

${rpmName}`,
    generic: (name, link, rpmName, context = {}) => `Hi ${name} 👋 Your policy renewal is coming up${renewalPolicyInline(context)}. Here's a quick update for you.

${link}

Best regards,

${rpmName}`
  }
}

function stripExistingSignature(message = '') {
  // Remove any trailing "Best regards" block so we can enforce one standard signature.
  return message.replace(/\n+\s*Best regards,?\s*\n+[\s\S]*$/i, '').trim()
}

function buildSignature(rpmName) {
  const safeRpmName = rpmName || 'Your Advisor'
  return `Best regards,\n\n${safeRpmName}\nEdelweiss Life Insurance`
}

  function withStandardSignature(message, rpmName) {
  const body = stripExistingSignature(message)
    return `${body}\n\n${buildSignature(rpmName)}`
}

function renewalPolicyInline(context = {}) {
  const policyNumber = (context.policyNumber || '').toString().trim()
  const policyName = (context.policyName || context.productName || '').toString().trim()

  if (policyNumber && policyName) return ` (${policyNumber}, ${policyName})`
  if (policyNumber) return ` (${policyNumber})`
  if (policyName) return ` (${policyName})`
  return ''
}

function withMessageContext(message, context = {}) {
  const policyNumber = (context.policyNumber || '').toString().trim()
  const policyName = (context.policyName || context.productName || '').toString().trim()

  const contextParts = []
  if (policyNumber) contextParts.push(`Policy Number: ${policyNumber}`)
  if (policyName) contextParts.push(`Policy Name: ${policyName}`)
  if (contextParts.length === 0) return message

  const contextLine = contextParts.join(' | ')

  // Insert context right after greeting so customer sees policy details immediately.
  const greetingBreak = message.indexOf('\n\n')
  if (greetingBreak === -1) {
    return `${message}\n\n${contextLine}`
  }

  return `${message.slice(0, greetingBreak)}\n\n${contextLine}\n\n${message.slice(greetingBreak + 2)}`
}

function formatDiwaliDueDate(value = '') {
  const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(value)
  const date = m ? new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])) : new Date(value)
  if (!value || isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export const DIWALI_VERSIONS = {
  wishes: 'Diwali wishes only',
  renewal: 'Diwali wishes + renewal summary',
}

export const NEW_YEAR_VERSIONS = {
  wishes: 'Send New Year Wish',
  renewal: 'Send New Year Wish + Renewal Summary',
}

function getNewYearMessage(version, customerName, link, rpmName, context = {}) {
  const footer = `Warm regards,\n${rpmName || 'Your Advisor'}\n*Edelweiss Life Insurance*`
  const name = customerName || 'there'

  if (version === 'renewal') {
    const amount = Number(String(context.premium ?? '').replace(/[^\d.]/g, ''))
    const policyNumber = context.policyNumber || '[Policy Number]'
    const dueDate = context.dueDate ? formatDiwaliDueDate(context.dueDate) : '[Due Date]'
    const premium = amount > 0 ? amount.toLocaleString('en-IN') : '[Amount]'
    return `Dear ${name},\n\nHappy New Year! Wishing you and your loved ones a safe, healthy, and joyful 2027—thank you for trusting us with what matters most.\n\nTo keep your family’s safety net uninterrupted as the year turns, here is your upcoming policy renewal summary:\n\n• *Policy No:* ${policyNumber}\n• *Due Date:* ${dueDate}\n• *Premium Due:* ₹${premium}\n\nWe also made a little something for you—a quick 2027 resolution card to set your intentions for the year ahead. Give it a try below!\n\n👉 ${link}\n\n${footer}`
  }

  return `Dear ${name},\n\nHappy New Year! Wishing you and your loved ones a safe, healthy, and joyful 2027—we’re truly grateful to be a small part of your journey.\n\nHere’s a little something we made for you: a simple 2027 resolution card to capture what matters most this year. Tap the link below to give it a try!\n\n👉 ${link}\n\n${footer}`
}

function getDiwaliMessage(version, customerName, link, rpmName, context = {}) {
  const name = customerName || 'there'
  const advisor = rpmName || 'Your Advisor'
  const footer = `Warm regards,\n${advisor}\n*Edelweiss Life Insurance*`
  const linkLine = link ? `\n\n\ud83d\udc49 ${link}` : ''

  if (version === 'renewal') {
    const amount = Number(String(context.premium ?? '').replace(/[^\d.]/g, ''))
    const ph = context.placeholders
    const details = [
      (ph || context.policyNumber) && `\u2022 *Policy No:* ${context.policyNumber || '[Policy Number]'}`,
      (ph || context.dueDate) && `\u2022 *Due Date:* ${context.dueDate ? formatDiwaliDueDate(context.dueDate) : '[Due Date]'}`,
      (ph || amount > 0) && `\u2022 *Premium Due:* \u20b9${amount > 0 ? amount.toLocaleString('en-IN') : '[Amount]'}`,
    ].filter(Boolean).join('\n\n')

    return `Dear ${name},\n\nWe wish you a luminous, joyful, and blessed Deepavali!\n\nWhile you brighten every corner of your home with lights and sweets, remember the quietest, most powerful gift you give your family: the promise that they will always be protected and secure.\n\nTo ensure your family\u2019s safety net and accumulated benefits stay completely uninterrupted, here is a quick summary of your upcoming policy renewal:\n\n${details}\n\nThank you for letting us protect what your heart holds closest. Have a safe, healthy, and prosperous festive season!${linkLine}\n\n${footer}`
  }

  return `Dear ${name},\n\nWe wish you and your loved ones a sparkling, serene, and Happy Deepavali!\n\nDiyas illuminate our doorsteps, but the purest light in your home is the laughter of your children and the peace of mind of your elders. By standing guard over their future, you ensure that no matter what storms come, their world will never go dark.\n\nMay your home always be filled with endless warmth, good health, and sweet moments with the ones you hold closest to your heart.${linkLine}\n\n${footer}`
}

export function getWhatsAppMessage(demoType, persona, customerName, link, rpmName, context = {}) {
  if (context.newYearVersion) {
    return getNewYearMessage(context.newYearVersion, customerName, link, rpmName, context)
  }

  if (context.diwaliVersion) {
    return getDiwaliMessage(context.diwaliVersion, customerName, link, rpmName, context)
  }

  const variants = MESSAGES[demoType] || MESSAGES.creative
  const fn = (persona && variants[persona]) ? variants[persona] : variants.generic

  if (demoType === 'quiz') {
    const phone = (context.rpmPhone || '').replace(/\D/g, '')
    const phoneLine = phone ? ` (+91 ${phone})` : ''
    return withStandardSignature(
      `Hi ${customerName || 'there'},\n\nI\u2019m ${rpmName || 'your Relationship Manager'}, your Relationship Manager from Edelweiss Life Insurance.\n\nPlease save my number${phoneLine} and feel free to reach out anytime for any policy-related queries or assistance.\n\nAlso, here\u2019s a quick 1-minute activity for you\u2014discover your Money Personality:\n\n\ud83d\udc49 ${link}`,
      rpmName || 'Your Advisor'
    )
  }

  if (demoType === 'rm-introduction') {
    const phone = (context.rpmPhone || '').replace(/\D/g, '')
    const phoneLine = phone ? `\n\nYou can reach me at +91 ${phone}.` : ''
    return withStandardSignature(
      `Hi ${customerName || 'there'},\n\nI’m ${rpmName || 'your Relationship Manager'}, your ${context.designation || 'Relationship Manager'} from Edelweiss Life Insurance.\n\nI hope you received our message introducing me as your Relationship Manager. Please save my number and feel free to reach out for any policy-related queries or assistance.${phoneLine}`,
      rpmName || 'Your Advisor'
    )
  }

  if (demoType === 'creative' && context.contentTitle?.toLowerCase().includes('raksha bandhan')) {
    return withStandardSignature(
      `Hi ${customerName || 'there'},\n\nWishing you and your family a very happy Raksha Bandhan.`,
      rpmName || 'Your Advisor'
    )
  }
  
  // For word-hunt, book-insight, mood, and renewal-card, use persona-specific multi-line format with RPM name
  if ((demoType === 'word-hunt' || demoType === 'book-insight' || demoType === 'mood' || demoType === 'renewal-card') && rpmName) {
    const personaMessages = PERSONA_MESSAGES[demoType]
    const messageFn = (persona && personaMessages[persona]) ? personaMessages[persona] : personaMessages.generic
    if (demoType === 'renewal-card') {
      return withStandardSignature(messageFn(customerName || 'there', link, rpmName, context), rpmName)
    }
    return withStandardSignature(
      messageFn(customerName || 'there', link, rpmName),
      rpmName
    )
  }

  if (demoType === 'bonus-announcement') {
    return withStandardSignature(
      fn(customerName || 'there', link, rpmName || 'Your Advisor', context.productName, context),
      rpmName || 'Your Advisor'
    )
  }

  return withStandardSignature(
    withMessageContext(
      fn(customerName || 'there', link, rpmName || 'Your Advisor', context.productName, context),
      context
    ),
    rpmName || 'Your Advisor'
  )
}
