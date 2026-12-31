import type { Element, ElementContent, Root } from 'hast'
import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'

function textContent(node: ElementContent): string {
  if (node.type === 'text') return node.value
  if (node.type !== 'element') return ''
  if (node.tagName === 'img') return String(node.properties.alt ?? '')
  return node.children.map(textContent).join('')
}

function element(tagName: string, properties: Element['properties'], children: ElementContent[]): Element {
  return { type: 'element', tagName, properties, children }
}

function rehypeContents() {
  return (tree: Root) => {
    const entries: Element[] = []
    function collect(nodes: Root['children'] | ElementContent[]) {
      for (const node of nodes) {
        if (node.type !== 'element') continue
        const id = node.properties.id
        if ((node.tagName === 'h2' || node.tagName === 'h3') && typeof id === 'string') {
          entries.push(element('li', { className: node.tagName === 'h3' ? ['toc-subheading'] : [] }, [
            element('a', { href: `#${encodeURIComponent(id)}` }, [
              { type: 'text', value: textContent(node) },
            ]),
          ]))
        }
        collect(node.children)
      }
    }

    collect(tree.children)
    const prose = element('div', { className: ['markdown-prose'] }, [])
    const residual: Root['children'] = []
    for (const node of tree.children) {
      if (node.type === 'doctype') residual.push(node)
      else prose.children.push(node)
    }
    if (!entries.length) {
      tree.children = [...residual, prose]
      return
    }

    const nav = element('nav', { className: ['article-toc'], ariaLabel: '목차' }, [
      element('p', {}, [{ type: 'text', value: '목차' }]),
      element('ul', {}, entries),
    ])
    tree.children = [...residual, element('div', { className: ['article-grid'] }, [nav, prose])]
  }
}

export function Markdown({ body, contents = false }: { body: string; contents?: boolean }) {
  return (
    <div className={contents ? 'markdown-with-contents' : 'markdown-prose'}>
      <ReactMarkdown
        skipHtml
        remarkPlugins={[remarkGfm]}
        rehypePlugins={contents
          ? [[rehypeSlug, { prefix: 'section-' }], rehypeContents, rehypeHighlight]
          : [rehypeHighlight]}
        components={{
          table: ({ children }) => (
            <div className="table-scroll" tabIndex={0} role="region" aria-label="표">
              <table>{children}</table>
            </div>
          ),
          pre: ({ children }) => <pre tabIndex={0}>{children}</pre>,
        }}
      >
        {body}
      </ReactMarkdown>
    </div>
  )
}
