const vscode = require('vscode');

exports.run = async function () {
    const extension = vscode.extensions.getExtension('paiqo.databricks-vscode');
    if (!extension) {
        throw new Error('Databricks extension not found in the web host');
    }
    await extension.activate();
    const commands = await vscode.commands.getCommands(true);
    for (const id of ['databricksConnections.refresh', 'databricksApi.sendToApi']) {
        if (!commands.includes(id)) {
            throw new Error(`Missing command after activation: ${id}`);
        }
    }
    console.log('Databricks web activation and command registration passed');
};
