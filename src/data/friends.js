export const friendProfiles = {
  deepthi: {
    username: 'Deepthi@2211',
    password: '2211',
    displayName: 'Deepthi D',
    avatar: '💜',
    emoji: '🌸',
    role: 'My Best Friend Forever',
    color: 'violet',
    letter: `You will always be my best friend and no one can replace your spot and priority. When I joined this college the only girl who genuinely spoke to me without any bad intentions like others — from that day I just felt that I should make sure that I never lose such a type of friend.

You have been through a lot of Trauma and I will always be by your side no matter what. Even if the world is against you, I will always be the one standing by your side. Whenever we fight it's pretty common that we would always end up speaking to each other and solve things.

My advice to you for your future is that you should always stand tall, make sure that you make your parents happy, because there is no one in the entire world more important than parents.

Even after this college I will always be in touch with you, calling you at least 3-4 times a month just to eat your brainless head. And please do come out whenever I call you because you are the only trusted best friend of mine to whom I can share all my thoughts.

— Your friend, Dhanush 💜`,
  },

  hamsa: {
    username: 'Hamsa@2501',
    password: '2501',
    displayName: 'Hamsa R',
    avatar: '💙',
    emoji: '🦢',
    role: 'The Strongest Girl I Know',
    color: 'cyan',
    letter: `The first day I saw you I was not sure that we would become so close as best friends. Because when I saw you at first, I thought "She won't speak with people like us" and all. But my assumption was wrong.

You have always been the strongest girl when it comes to tolerating the pain or handling mental stress. And I am so sorry that I lost the water bottle that you gifted me — Actually I searched the entire gym for 2 hours but I couldn't find it.

But I will always be there for you. You can just think of me whenever you just need me — I will be there for you.

After this college I am not sure whether you will be in contact with me or not, but I am sure that I would always remember you. And my suggestion is that I know you will become a Lawyer and make your parents proud. But please don't cry whenever you drink and also please don't drink raw — my personal advice.

— Your friend, Dhanush 💙`,
  },

  varsha: {
    username: 'Varsha1507',
    password: '1507',
    displayName: 'Varsha',
    avatar: '💚',
    emoji: '🌿',
    role: 'My Tom Boy',
    color: 'emerald',
    letter: `Varsha, we were vibing in the starting of the sem — you pulling my leg and me pulling yours. You have always been my tom boy.

I don't know why but you always give me a brother kind of feeling when I am with you. You just trust me so blindly that even me myself I doubt sometimes about my confidence that I have.

Though you have always been supporting and giving me advices — thank you for everything that you have done for me.

And I will always be the well wisher for your future in whatever you are interested in.

— Your friend, Dhanush 💚`,
  },

  charvick: {
    username: 'Charvick',
    password: 'Charvick',
    displayName: 'Charvick',
    avatar: '🧡',
    emoji: '🔥',
    role: 'The Best Bro',
    color: 'amber',
    letter: `Broo you have always been the best friend in that college. We might have fought in the beginning because of some misconceptions but you have always been there for me, supporting me in all ways that you could.

My advice for you is that yes bro, people may use and take you for granted, but your main focus should be on focusing on your goals and soon become a successful millionaire and a Good Businessman.

And I am damn sure that you have that Capability. Wishing you all the Success.

— Your friend, Dhanush 🧡`,
  },

  ganavi: {
    username: 'Ganavi',
    password: 'Ganavi',
    displayName: 'Ganavi',
    avatar: '🩷',
    emoji: '🌷',
    role: 'Someone Special',
    color: 'rose',
    letter: `Hey, you know what — I never imagined that I would literally become friends with you. The day when I saw you I literally felt something that I can't explain in words. From then I just started and I somehow got your insta and I started texting with you. It was all good.

I promise that at first my intention was not to be in a relationship with you but just to become a friend of yours. When time passed on I just don't know what happened with me — I just wanted to have you in my life.

But I then realised this is not the right time to do all these. But I still wanted to be a good friend of yours. I am sorry if my friends would have hurt you on that night and I apologise for what I have done. And I don't want to hurt you — I know your past was so traumatic and I just don't want to put you again in that situation.

My intention is literally not to hurt you. And finally I am very sorry. I pray to God that you achieve all your Dreams.

— Your friend, Dhanush 🩷`,
  },
};

// Build the demo users array from the profiles
export const demoUsers = Object.values(friendProfiles).map((p) => ({
  username: p.username,
  password: p.password,
  displayName: p.displayName,
  avatar: p.avatar,
  emoji: p.emoji,
  role: p.role,
  color: p.color,
  letter: p.letter,
}));

// Lookup helper — finds profile by username (case-insensitive)
export const findUserByUsername = (username) => {
  const normalized = username.trim().toLowerCase();
  return demoUsers.find((u) => u.username.toLowerCase() === normalized) || null;
};
