import { Hono } from 'hono';
import type { UiResponse } from '@devvit/web/shared';
import { context, reddit, redis } from '@devvit/web/server';

type QuizFormValues = {
  readRules?: boolean;
  notSpam?: boolean;
  beNice?: boolean;
};

export const forms = new Hono();

forms.post('/quiz-submit', async (c) => {
  const { readRules, notSpam, beNice } = await c.req.json<QuizFormValues>();
  
  if (readRules && notSpam && beNice) {
    try {
      const username = await reddit.getCurrentUsername();
      
      if (username) {
        // Save to Redis so they don't have to take the quiz again!
        await redis.set(`verified_${username}`, 'true');
      }

      if (context.postId) {
        await reddit.approve(context.postId);
      }
      
      return c.json<UiResponse>(
        {
          showToast: {
            text: 'Success! Your post has been approved and you are now a Verified User!',
            appearance: 'success',
          },
        },
        200
      );
    } catch (error) {
      console.error('Failed to approve post:', error);
      return c.json<UiResponse>(
        {
          showToast: 'Passed the quiz, but failed to approve (Mod permissions needed?)',
        },
        200
      );
    }
  }

  return c.json<UiResponse>(
    {
      showToast: 'Quiz failed. Please agree to all community rules to post.',
    },
    200
  );
});
