function doGet(e) {
  try {
    var listTitle = e.parameter.list || "Список покупок";
    var items = JSON.parse(e.parameter.items || "[]");

    var taskLists = Tasks.Tasklists.list().items || [];
    var taskListId = null;

    for (var i = 0; i < taskLists.length; i++) {
      if (taskLists[i].title === listTitle) {
        taskListId = taskLists[i].id;
        break;
      }
    }

    if (!taskListId) {
      var newList = Tasks.Tasklists.insert({title: listTitle});
      taskListId = newList.id;
    }

    for (var j = 0; j < items.length; j++) {
      Tasks.Tasks.insert({title: items[j]}, taskListId);
    }

    return ContentService
      .createTextOutput(JSON.stringify({success: true, created: items.length}))
      .setMimeType(ContentService.MimeType.JSON);

  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: err.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
