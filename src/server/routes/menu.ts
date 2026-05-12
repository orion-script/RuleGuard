import { Hono } from 'hono';
import type { UiResponse } from '@devvit/web/shared';
import { context } from '@devvit/web/server';
import { createPost } from '../core/post';

export const menu = new Hono();

menu.post('/post-create', async (c) => {
  try {
    const post = await createPost();

    return c.json<UiResponse>(
      {
        navigateTo: `https://reddit.com/r/${context.subredditName}/comments/${post.id}`,
      },
      200
    );
  } catch (error) {
    console.error(`Error creating post: ${error}`);
    return c.json<UiResponse>(
      {
        showToast: 'Failed to create post',
      },
      400
    );
  }
});

menu.post('/start-quiz', async (c) => {
  return c.json<UiResponse>(
    {
      showForm: {
        name: 'ruleQuiz',
        form: {
          title: 'Community Rule Quiz',
          description: 'Answer these 3 questions correctly to verify your post.',
          fields: [
            {
              type: 'boolean',
              name: 'readRules',
              label: '🧙‍♂️ I have read the Sacred Texts (the subreddit rules) and agree to follow them.',
              defaultValue: false,
            },
            {
              type: 'boolean',
              name: 'notSpam',
              label: '🤖 I swear on my motherboard that I am not a spam bot.',
              defaultValue: false,
            },
            {
              type: 'boolean',
              name: 'beNice',
              label: '💖 I promise to be excellent to my fellow community members.',
              defaultValue: false,
            },
          ],
          acceptLabel: 'Verify My Post!',
        } as any,
      },
    },
    200
  );
});
