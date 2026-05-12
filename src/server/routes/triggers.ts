import { Hono } from 'hono';
import type { OnAppInstallRequest, TriggerResponse } from '@devvit/web/shared';
import { context, reddit, redis } from '@devvit/web/server';
import { createPost } from '../core/post';

export const triggers = new Hono();

triggers.post('/on-app-install', async (c) => {
  try {
    const post = await createPost();
    const input = await c.req.json<OnAppInstallRequest>();

    return c.json<TriggerResponse>(
      {
        status: 'success',
        message: `Post created in subreddit ${context.subredditName} with id ${post.id} (trigger: ${input.type})`,
      },
      200
    );
  } catch (error) {
    console.error(`Error creating post: ${error}`);
    return c.json<TriggerResponse>(
      {
        status: 'error',
        message: 'Failed to create post',
      },
      400
    );
  }
});

triggers.post('/on-post-submit', async (c) => {
  try {
    const input = await c.req.json();
    console.log(`>>> Post detected! ID: ${input.post.id} from u/${input.author.name}`);
    const postId = input.post.id;
    const authorName = input.author.name;

    // Check if user is already verified
    const isVerified = await redis.get(`verified_${authorName}`);
    if (isVerified === 'true') {
      console.log(`User u/${authorName} is already verified. Auto-approving post.`);
      await reddit.approve(postId);
      return c.json({ status: 'success' }, 200);
    }

    // Comment on the post for unverified users
    await reddit.submitComment({
      id: postId,
      text: `Hi u/${authorName}! Welcome to the community! 🛡️\n\nTo verify and approve your post, please click the **"..."** menu below your post and select **"Take Rule Quiz"**. \n\nOnce you pass, your post will be automatically approved and you won't have to do this again!`,
    });

    return c.json({ status: 'success' }, 200);
  } catch (error) {
    console.error(`Error in on-post-submit: ${error}`);
    return c.json({ status: 'error' }, 400);
  }
});
