import {Client} from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { response } from 'express';
const client = new Client({ name: 'my-client', version: '1.0.0' });

const transport = new StdioClientTransport({
    command: 'node',
    args: ['./mcp.server.js'],
});

await client.connect(transport);



client.listTools().then(response => {
    console.log(response); 
});
