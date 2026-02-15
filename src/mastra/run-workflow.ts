import { config } from 'dotenv';
config();
import { mastra } from './index';

async function runContentWorkflow() {
  console.log('🚀 Running workflow programmatically...\n');

  try {
    // Get the workflow instance
    const workflow = mastra.getWorkflow('contentWorkflow');

    if (!workflow) {
      throw new Error(`Workflow with ID contentWorkflow not found`);
    }

    // Create a run instance
    const run = await workflow.createRun();

    // Execute with test data
    const result = await run.start({
      inputData: {
        content:
          'Climate change is one of the most pressing challenges of our time, requiring immediate action from governments, businesses, and individuals worldwide.',
        type: 'blog',
      },
    });

    if (result.status === 'success') {
      console.log('✅ Success!');
      console.log('📊 Result:', JSON.stringify(result.result, null, 2));
    } else {
      console.error('❌ Workflow not successful:', result.status);
      console.error(JSON.stringify(result, null, 2));
    }

  } catch (error) {
    console.error('❌ Error:', (error as Error).message);
    if (error instanceof Error && error.stack) {
      console.error(error.stack);
    }
  }
}

// Run the workflow
runContentWorkflow();
