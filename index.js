const fs = require('fs').promises;
const path = require('path');

//lay tham so tu commandline
const args = process.argv.slice(2);
const command = args[0];

//thu muc lam viec hien tai khi chay lenh
// (khac voi_dirname la thu muc chua file index)
const currentDir = process.cwd(); 

//HAM CHINH XU LY LOI
async function fileManager(){
    try{
        switch(command){
            case'read':
            if(args.length < 2){
                console.log('Usage: node index.js read <fileName>');
                return;
            }
            const readPath = path.join(currentDir, args[1]);
            const content = await fs.readFile(readPath, 'utf-8');
            console.log('file content:', content);
            break;
            case'write':
            if(args.length < 3){
                console.log('Usage: node index.js write <fileName> <content>');
                return;
            }
            const writePath = path.join(currentDir, args[1]);
            const contentW = args.slice(2).join(' ');   // để ghi nhiều từ
             await fs.writeFile(writePath, contentW);
            console.log(`File ${args[1]} has been written successfully.`);
            break;
            case 'delete':
                if(args.length < 2){
                    console.log('Usage: node index.js delete <fileName>');
                    return;
                }
                const deletePath = path.join(currentDir, args[1]);
                await fs.unlink(deletePath);
                console.log( `file ${args[1]} has been deleted successfully`);
                break;
            case 'update':
                if (args.length < 3) {
                    console.log('Usage: node index.js update <fileName> <content>');
                    return;
                }
                const updatePath = path.join(currentDir, args[1]);
                const updateContent = ` ${args.slice(2).join(' ')}\n`;
                await fs.appendFile(updatePath, updateContent);
                console.log(`File ${args[1]} đã được cập nhật.`);
                break;
            case 'list':
                try {
                    const files = await fs.readdir(currentDir);
                    if (files.length === 0) {
                        console.log('📂 Thư mục hiện tại trống.');
                    } else {
                        console.log('📂 Danh sách file trong thư mục hiện tại:');
                        files.forEach(file => console.log(' -', file));
                    }
                } catch (err) {
                    console.log('Error khi đọc thư mục:', err.message);
                }
                break;
            default:
                console.log(`available commmands1
                    read <fileName>            : read file content
                    write <fileName> <content> : write content to file
                    delete <fileName>          : delete 
                    list                       : List all files in current directory`);
                
        }
    } catch(err){
        console.log('Error:', err.message);
    }

}
fileManager();