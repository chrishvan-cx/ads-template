'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import TextAlign from '@tiptap/extension-text-align'
import { useState } from 'react'
import styled from 'styled-components'

const EditorContainer = styled.div`
  background: #fff;
  border-radius: 0;
  min-height: 300px;
`

const MenuBar = styled.div`
  background: #f8f9fa;
  border-bottom: 1px solid #e1e1e1;
  padding: 12px 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
`

const MenuButton = styled.button<{ $isActive?: boolean }>`
  background: ${props => props.$isActive ? '#007bff' : 'transparent'};
  color: ${props => props.$isActive ? '#fff' : '#333'};
  border: 1px solid ${props => props.$isActive ? '#007bff' : '#dee2e6'};
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 4px;
  
  &:hover {
    background: ${props => props.$isActive ? '#0056b3' : '#e9ecef'};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

const Divider = styled.div`
  width: 1px;
  height: 24px;
  background: #dee2e6;
  margin: 0 4px;
`

const EditorArea = styled.div`
  padding: 16px;
  min-height: 250px;
  
  .ProseMirror {
    outline: none;
    font-size: 16px;
    line-height: 1.6;
    
    h1, h2, h3, h4, h5, h6 {
      margin-top: 24px;
      margin-bottom: 12px;
      font-weight: 600;
    }
    
    h1 { font-size: 28px; }
    h2 { font-size: 24px; }
    h3 { font-size: 20px; }
    h4 { font-size: 18px; }
    h5 { font-size: 16px; }
    h6 { font-size: 14px; }
    
    p {
      margin-bottom: 16px;
      
      &:last-child {
        margin-bottom: 0;
      }
    }
    
    ul, ol {
      margin-bottom: 16px;
      padding-left: 24px;
    }
    
    li {
      margin-bottom: 4px;
    }
    
    blockquote {
      border-left: 4px solid #007bff;
      padding-left: 16px;
      margin: 16px 0;
      font-style: italic;
      color: #666;
    }
    
    code {
      background: #f8f9fa;
      padding: 2px 6px;
      border-radius: 4px;
      font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      font-size: 14px;
    }
    
    pre {
      background: #f8f9fa;
      padding: 16px;
      border-radius: 8px;
      overflow-x: auto;
      margin: 16px 0;
      
      code {
        background: none;
        padding: 0;
      }
    }
    
    hr {
      border: none;
      border-top: 2px solid #e1e1e1;
      margin: 24px 0;
    }
    
    strong {
      font-weight: 600;
    }
    
    em {
      font-style: italic;
    }
    
    a {
      color: #007bff;
      text-decoration: none;
      
      &:hover {
        text-decoration: underline;
      }
    }
    
    .editor-link {
      color: #007bff;
      text-decoration: underline;
      cursor: pointer;
      
      &:hover {
        text-decoration: underline;
        color: #0056b3;
      }
    }
    
    .editor-image {
      max-width: 100%;
      height: auto;
      border-radius: 8px;
      margin: 16px 0;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    
    /* Text alignment styles */
    .has-text-align-left {
      text-align: left;
    }
    
    .has-text-align-center {
      text-align: center;
    }
    
    .has-text-align-right {
      text-align: right;
    }
    
    .has-text-align-justify {
      text-align: justify;
    }
  }
  
  .ProseMirror p.is-editor-empty:first-child::before {
    color: #adb5bd;
    content: attr(data-placeholder);
    float: left;
    height: 0;
    pointer-events: none;
  }
`

const Dialog = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  background: white;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  padding: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  min-width: 300px;
`

const DialogInput = styled.input`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  font-size: 14px;
  margin-bottom: 12px;
  
  &:focus {
    outline: none;
    border-color: #007bff;
  }
`

const DialogButtons = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
`

const DialogButton = styled.button`
  padding: 6px 12px;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  background: white;
  cursor: pointer;
  font-size: 12px;
  
  &:hover {
    background: #f8f9fa;
  }
  
  &.primary {
    background: #007bff;
    color: white;
    border-color: #007bff;
    
    &:hover {
      background: #0056b3;
    }
  }
`

const MenuButtonContainer = styled.div`
  position: relative;
  display: inline-block;
`

interface RichTextEditorProps {
  content: string
  onChange: (content: string) => void
  placeholder?: string
  disabled?: boolean
}

export default function RichTextEditor({ 
  content, 
  onChange, 
  placeholder = "Start writing...",
  disabled = false 
}: RichTextEditorProps) {
  const [linkUrl, setLinkUrl] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [showLinkDialog, setShowLinkDialog] = useState(false)
  const [showImageDialog, setShowImageDialog] = useState(false)
  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'custom-link',
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'custom-image',
        },
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
    ],
    content,
    editable: !disabled,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    },
    editorProps: {
      attributes: {
        'data-placeholder': placeholder,
      },
    },
  })

  const addLink = () => {
    if (linkUrl) {
      editor?.chain().focus().extendMarkRange('link').setLink({ href: linkUrl }).run()
      setLinkUrl('')
      setShowLinkDialog(false)
    }
  }

  const removeLink = () => {
    editor?.chain().focus().unsetLink().run()
  }

  const addImage = () => {
    if (imageUrl) {
      editor?.chain().focus().setImage({ src: imageUrl }).run()
      setImageUrl('')
      setShowImageDialog(false)
    }
  }

  if (!editor) {
    return (
      <EditorContainer>
        <MenuBar>
          <div style={{ color: '#666', fontStyle: 'italic' }}>Loading editor...</div>
        </MenuBar>
        <EditorArea>
          <div style={{ 
            padding: '16px', 
            color: '#666', 
            fontStyle: 'italic',
            minHeight: '250px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            Editor is loading...
          </div>
        </EditorArea>
      </EditorContainer>
    )
  }

  return (
    <EditorContainer>
      <MenuBar>
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          $isActive={editor.isActive('bold')}
          disabled={disabled}
        >
          <strong>B</strong>
        </MenuButton>
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          $isActive={editor.isActive('italic')}
          disabled={disabled}
        >
          <em>I</em>
        </MenuButton>
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          $isActive={editor.isActive('strike')}
          disabled={disabled}
        >
          <s>S</s>
        </MenuButton>
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().toggleCode().run()}
          $isActive={editor.isActive('code')}
          disabled={disabled}
        >
          Code
        </MenuButton>
        
        <Divider />
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          $isActive={editor.isActive('heading', { level: 1 })}
          disabled={disabled}
        >
          H1
        </MenuButton>
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          $isActive={editor.isActive('heading', { level: 2 })}
          disabled={disabled}
        >
          H2
        </MenuButton>
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          $isActive={editor.isActive('heading', { level: 3 })}
          disabled={disabled}
        >
          H3
        </MenuButton>
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().setParagraph().run()}
          $isActive={editor.isActive('paragraph')}
          disabled={disabled}
        >
          P
        </MenuButton>
        
        <Divider />
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          $isActive={editor.isActive('bulletList')}
          disabled={disabled}
        >
          • List
        </MenuButton>
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          $isActive={editor.isActive('orderedList')}
          disabled={disabled}
        >
          1. List
        </MenuButton>
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          $isActive={editor.isActive('codeBlock')}
          disabled={disabled}
        >
          Code Block
        </MenuButton>
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          $isActive={editor.isActive('blockquote')}
          disabled={disabled}
        >
          Quote
        </MenuButton>
        
        <Divider />
        
        <MenuButtonContainer>
          <MenuButton
            type="button"
            onClick={() => setShowLinkDialog(!showLinkDialog)}
            $isActive={editor.isActive('link')}
            disabled={disabled}
          >
            🔗 Link
          </MenuButton>
          {showLinkDialog && (
            <Dialog>
              <DialogInput
                type="text"
                placeholder="Enter URL (e.g., https://example.com)"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addLink()
                  }
                }}
              />
              <DialogButtons>
                <DialogButton
                  type="button"
                  onClick={() => {
                    setShowLinkDialog(false)
                    setLinkUrl('')
                  }}
                >
                  Cancel
                </DialogButton>
                <DialogButton
                  type="button"
                  onClick={removeLink}
                  disabled={!editor.isActive('link')}
                >
                  Remove Link
                </DialogButton>
                <DialogButton
                  type="button"
                  className="primary"
                  onClick={addLink}
                >
                  Add Link
                </DialogButton>
              </DialogButtons>
            </Dialog>
          )}
        </MenuButtonContainer>
        
        <MenuButtonContainer>
          <MenuButton
            type="button"
            onClick={() => setShowImageDialog(!showImageDialog)}
            disabled={disabled}
          >
            🖼️ Image
          </MenuButton>
          {showImageDialog && (
            <Dialog>
              <DialogInput
                type="text"
                placeholder="Enter image URL (e.g., https://example.com/image.jpg)"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addImage()
                  }
                }}
              />
              <DialogButtons>
                <DialogButton
                  type="button"
                  onClick={() => {
                    setShowImageDialog(false)
                    setImageUrl('')
                  }}
                >
                  Cancel
                </DialogButton>
                <DialogButton
                  type="button"
                  className="primary"
                  onClick={addImage}
                >
                  Add Image
                </DialogButton>
              </DialogButtons>
            </Dialog>
          )}
        </MenuButtonContainer>
        
        <Divider />
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          $isActive={editor.isActive({ textAlign: 'left' })}
          disabled={disabled}
          title="Align Left"
        >
          ⬅️
        </MenuButton>
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          $isActive={editor.isActive({ textAlign: 'center' })}
          disabled={disabled}
          title="Align Center"
        >
          ⬜
        </MenuButton>
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          $isActive={editor.isActive({ textAlign: 'right' })}
          disabled={disabled}
          title="Align Right"
        >
          ➡️
        </MenuButton>
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('justify').run()}
          $isActive={editor.isActive({ textAlign: 'justify' })}
          disabled={disabled}
          title="Justify"
        >
          📏
        </MenuButton>
        
        <Divider />
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          disabled={disabled}
        >
          HR
        </MenuButton>
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().chain().focus().undo().run() || disabled}
        >
          Undo
        </MenuButton>
        
        <MenuButton
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().chain().focus().redo().run() || disabled}
        >
          Redo
        </MenuButton>
      </MenuBar>
      
      <EditorArea>
        <EditorContent editor={editor} />
      </EditorArea>
    </EditorContainer>
  )
}