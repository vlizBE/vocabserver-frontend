import GetTaskByInputAndOperation from './get-task-by-input-and-operation';

export default class VocabGetDeleteProgress extends GetTaskByInputAndOperation {
  async compute([vocab]) {
    const [deleteTask, waitTask] = await Promise.all([
      super.compute([vocab], {
        operation: 'http://mu.semte.ch/vocabularies/ext/VocabDeleteJob',
      }),
      super.compute([vocab], {
        operation: 'http://mu.semte.ch/vocabularies/ext/VocabDeleteWaitJob',
      }),
    ]);

    return {
      isInProgress: (deleteTask && !deleteTask.isSuccessful) || (waitTask && !waitTask.isSuccessful),
      deleteTask,
      isDeleting: deleteTask && !deleteTask.isSuccessful,
      waitTask,
      isWaiting: waitTask && !waitTask.isSuccessful,
    };
  }
}
